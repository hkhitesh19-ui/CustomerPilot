import { db } from "@/lib/db"
import { GSC_MASTER_KEYWORDS } from "@/lib/seo/gsc-keywords-catalog"

/**
 * Ensures GscTrackedKeyword table is seeded with the 120 master keywords on first run,
 * then returns all active tracked keywords ordered by serviceId and keyword.
 */
export async function getActiveGscTrackedKeywords() {
  const count = await db.gscTrackedKeyword.count()
  if (count === 0) {
    await db.$transaction(
      GSC_MASTER_KEYWORDS.map((item) =>
        db.gscTrackedKeyword.upsert({
          where: { keyword: item.keyword },
          update: {},
          create: {
            serviceId: item.serviceId,
            serviceName: item.serviceName,
            targetUrl: item.targetUrl,
            keyword: item.keyword,
            isActive: true,
          },
        })
      )
    )
  }

  return db.gscTrackedKeyword.findMany({
    where: { isActive: true },
    orderBy: [{ serviceId: "asc" }, { keyword: "asc" }],
  })
}
