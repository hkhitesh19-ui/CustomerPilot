/**
 * Zero-dependency pure-JS PKZIP archive builder (STORE method, standard CRC-32).
 * Produces valid .zip files compatible with Windows Explorer, macOS, 7-Zip, WinRAR, and unzip.
 */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i++) {
    let c = i
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[i] = c >>> 0
  }
  return table
})()

function crc32(buf: Buffer): number {
  let crc = 0xffffffff
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

export interface ZipEntryInput {
  name: string
  data: Buffer
}

export function buildZipBuffer(entries: ZipEntryInput[]): Buffer {
  const localParts: Buffer[] = []
  const centralParts: Buffer[] = []
  let offset = 0

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name.replace(/\\/g, "/"), "utf8")
    const crc = crc32(entry.data)
    const size = entry.data.length

    // Local File Header (30 bytes + filename)
    const localHeader = Buffer.alloc(30)
    localHeader.writeUInt32LE(0x04034b50, 0) // signature
    localHeader.writeUInt16LE(20, 4)         // version needed
    localHeader.writeUInt16LE(0x0800, 6)     // UTF-8 flag
    localHeader.writeUInt16LE(0, 8)          // compression: STORE
    localHeader.writeUInt16LE(0, 10)         // mod time
    localHeader.writeUInt16LE(0x5421, 12)    // mod date
    localHeader.writeUInt32LE(crc, 14)
    localHeader.writeUInt32LE(size, 18)
    localHeader.writeUInt32LE(size, 22)
    localHeader.writeUInt16LE(nameBuf.length, 26)
    localHeader.writeUInt16LE(0, 28)         // extra len

    localParts.push(localHeader, nameBuf, entry.data)

    // Central Directory Header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46)
    centralHeader.writeUInt32LE(0x02014b50, 0) // signature
    centralHeader.writeUInt16LE(20, 4)         // version made by
    centralHeader.writeUInt16LE(20, 6)         // version needed
    centralHeader.writeUInt16LE(0x0800, 8)     // UTF-8 flag
    centralHeader.writeUInt16LE(0, 10)         // compression: STORE
    centralHeader.writeUInt16LE(0, 12)         // mod time
    centralHeader.writeUInt16LE(0x5421, 14)    // mod date
    centralHeader.writeUInt32LE(crc, 16)
    centralHeader.writeUInt32LE(size, 20)
    centralHeader.writeUInt32LE(size, 24)
    centralHeader.writeUInt16LE(nameBuf.length, 28)
    centralHeader.writeUInt16LE(0, 30)         // extra len
    centralHeader.writeUInt16LE(0, 32)         // comment len
    centralHeader.writeUInt16LE(0, 34)         // disk start
    centralHeader.writeUInt16LE(0, 36)         // internal attrs
    centralHeader.writeUInt32LE(0, 38)         // external attrs
    centralHeader.writeUInt32LE(offset, 42)    // local header offset

    centralParts.push(centralHeader, nameBuf)
    offset += localHeader.length + nameBuf.length + size
  }

  const centralDir = Buffer.concat(centralParts)
  const eocd = Buffer.alloc(22)
  eocd.writeUInt32LE(0x06054b50, 0)              // EOCD signature
  eocd.writeUInt16LE(0, 4)                       // disk number
  eocd.writeUInt16LE(0, 6)                       // central dir disk
  eocd.writeUInt16LE(entries.length, 8)          // entries on disk
  eocd.writeUInt16LE(entries.length, 10)         // total entries
  eocd.writeUInt32LE(centralDir.length, 12)      // central dir size
  eocd.writeUInt32LE(offset, 16)                 // central dir offset
  eocd.writeUInt16LE(0, 20)                      // comment len

  return Buffer.concat([...localParts, centralDir, eocd])
}
