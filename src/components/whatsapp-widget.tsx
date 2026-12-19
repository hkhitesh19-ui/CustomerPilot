"use client"

import React, { useState } from "react"
import { usePathname } from "next/navigation"
import { X } from "lucide-react"

interface WhatsAppWidgetProps {
  phoneNumber?: string
  message?: string
}

export function WhatsAppFloatingWidget({
  phoneNumber = "919033304707",
  message = "Hi CustomerPilot Team, I want to know more about CustomerPilot for my business.",
}: WhatsAppWidgetProps) {
  const pathname = usePathname()
  const [showTooltip, setShowTooltip] = useState(true)

  // Do not render platform support widget on customer-facing digital cards or stamp pages
  if (pathname?.startsWith("/c/") || pathname?.startsWith("/s/") || pathname?.startsWith("/queue/") || pathname?.startsWith("/checkin")) {
    return null
  }

  const encodedMessage = encodeURIComponent(message)
  const cleanPhone = (phoneNumber || "919033304707").replace(/[^0-9]/g, "")
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`

  return (
    <div className="fixed z-50 flex flex-col gap-2 group select-none max-sm:bottom-20 max-sm:left-4 max-sm:items-start sm:bottom-6 sm:right-6 sm:items-end">
      {/* Floating Tooltip / Chat Callout */}
      {showTooltip && (
        <div className="relative bg-white text-slate-800 text-xs font-semibold py-2 px-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2 animate-bounce transition-all duration-300">
          <span>Need Help? <strong>Chat on WhatsApp</strong></span>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowTooltip(false)
            }}
            className="text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
            aria-label="Close tooltip"
          >
            <X className="w-3 h-3" />
          </button>
          {/* Tooltip caret */}
          <div className="absolute -bottom-1.5 max-sm:left-6 sm:right-6 w-3 h-3 bg-white border-l border-b border-slate-100 transform rotate-45" />
        </div>
      )}

      {/* Official WhatsApp Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with CustomerPilot on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-hidden"
      >
        {/* Pulsing ring animation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />

        {/* Official WhatsApp SVG Logo */}
        <svg
          className="w-7 h-7 fill-current relative z-10"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  )
}
