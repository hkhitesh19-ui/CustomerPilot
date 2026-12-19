export interface GscTrackedKeyword {
  serviceId: number
  serviceName: string
  targetUrl: string
  keyword: string
}

interface ServiceKeywordGroup {
  serviceId: number
  serviceName: string
  targetUrl: string
  keywords: string[]
}

const SERVICE_KEYWORD_GROUPS: ServiceKeywordGroup[] = [
  {
    serviceId: 1,
    serviceName: "Website (Sales Machine)",
    targetUrl: "/small-business-website-builder",
    keywords: [
      "mini website for small business india",
      "whatsapp store website builder india",
      "small business website builder india",
      "ecommerce website for bakery salon india",
      "local business website with whatsapp ordering",
      "affordable website for shop owner india",
      "dukan ke liye website kaise banaye",
      "business website without coding india",
      "online store builder for retail shop india",
      "best mini website maker for indian shopkeepers",
    ],
  },
  {
    serviceId: 2,
    serviceName: "GBP Optimization & SEO (RankPilot AI)",
    targetUrl: "/rankpilot",
    keywords: [
      "google business profile optimization service india",
      "google maps top 3 ranking service india",
      "local seo service for small business india",
      "google my business seo agency india",
      "how to rank #1 on google maps in india",
      "gbp ranking software india",
      "google 3 pack ranking service",
      "google business profile management service",
      "local seo for bakery restaurant salon india",
      "google maps par dukan top par kaise laye",
    ],
  },
  {
    serviceId: 3,
    serviceName: "POS Invoice & WhatsApp PDF Billing",
    targetUrl: "/whatsapp-pos-billing",
    keywords: [
      "pos billing software with whatsapp invoice india",
      "gst billing software for small shop india",
      "whatsapp pdf bill maker",
      "digital invoice sender on whatsapp india",
      "mobile billing app for shop owner india",
      "whatsapp par pdf bill kaise bheje",
      "simple pos software for bakery cafe retail",
      "paperless billing software india",
      "gst invoice generator whatsapp",
      "best cheap billing software than vyapar tally",
    ],
  },
  {
    serviceId: 4,
    serviceName: "Smart Digital Business Card",
    targetUrl: "/smart-digital-business-card",
    keywords: [
      "smart digital business card india",
      "nfc business card india",
      "digital visiting card with qr code india",
      "digital vcard qr generator india",
      "dukan ke liye digital visiting card",
      "contactless visiting card for shop india",
      "bio link qr code for local business",
      "digital business card with google review link",
      "whatsapp digital visiting card maker",
      "best digital business card for salon cafe",
    ],
  },
  {
    serviceId: 5,
    serviceName: "AI Google Review Booster (QR)",
    targetUrl: "/ai-google-review-qr-generator",
    keywords: [
      "google review qr code generator",
      "qr code generator google review india",
      "google review link and qr code generator",
      "ai google review generator qr code",
      "smart google review standee qr india",
      "how to get more 5 star google reviews india",
      "qr code scan karke google review kaise le",
      "billing counter google review qr code",
      "automated google review software india",
      "negative review filter software google maps",
    ],
  },
  {
    serviceId: 6,
    serviceName: "AI Review AutoReply",
    targetUrl: "/ai-google-review-autoreply",
    keywords: [
      "ai google review auto reply software",
      "auto reply to google reviews india",
      "ai google review response generator",
      "google business profile auto reply tool",
      "automated owner reply for google maps reviews",
      "1 click google review reply tool",
      "google review reply bot india",
      "how to auto reply to google reviews",
      "ai review management software for shops india",
      "google review ka jawab auto kaise de",
    ],
  },
  {
    serviceId: 7,
    serviceName: "Digital Loyalty VIP Club",
    targetUrl: "/whatsapp-digital-loyalty-card",
    keywords: [
      "whatsapp loyalty program india",
      "digital loyalty stamp card app india",
      "whatsapp digital loyalty card for shop",
      "customer loyalty software for cafe bakery india",
      "digital punch card system india",
      "shop ke liye digital loyalty card kaise banaye",
      "customer retention software for restaurant salon india",
      "app free loyalty program whatsapp",
      "grahak ko repeat lane wala software",
      "best alternative to stamp me reelo india",
    ],
  },
  {
    serviceId: 8,
    serviceName: "WhatsApp Group Booster",
    targetUrl: "/whatsapp-group-booster",
    keywords: [
      "whatsapp group qr code lead capture",
      "whatsapp broadcast list builder india",
      "whatsapp customer number collector qr",
      "whatsapp group booster tool for shops",
      "how to grow whatsapp customer list in retail shop",
      "qr code whatsapp group joiner india",
      "whatsapp marketing lead capture for local shop",
      "customer whatsapp data collect karne ka tarika",
      "dynamic qr code for whatsapp group",
      "billing counter whatsapp lead capture",
    ],
  },
  {
    serviceId: 9,
    serviceName: "WhatsApp AI ChatBot",
    targetUrl: "/whatsapp-chatbot",
    keywords: [
      "whatsapp chatbot for small business india",
      "whatsapp auto reply bot for shop",
      "whatsapp order taking bot for bakery restaurant",
      "24/7 whatsapp customer reply bot",
      "whatsapp chatbot without coding india",
      "whatsapp business auto reply software india",
      "whatsapp chatbot price in india",
      "whatsapp par auto order lene wala bot",
      "cheap alternative to wati interakt india",
      "official whatsapp api chatbot for local business",
    ],
  },
  {
    serviceId: 10,
    serviceName: "Online Digital QR Menu",
    targetUrl: "/digital-qr-menu",
    keywords: [
      "qr code menu maker free india",
      "digital menu with whatsapp ordering",
      "contactless restaurant menu qr india",
      "free online menu maker for cafe bakery",
      "qr code food menu generator india",
      "restaurant digital menu kaise banaye",
      "whatsapp menu ordering system for cafe",
      "table qr code menu for restaurant india",
      "digital catalog with 1 tap whatsapp order",
      "best free qr menu software for small restaurant",
    ],
  },
  {
    serviceId: 11,
    serviceName: "Free AI Google Review Generator",
    targetUrl: "/free-ai-google-review-generator",
    keywords: [
      "free ai google review generator",
      "5 star google review generator free",
      "ai review writer free online",
      "google review text generator india",
      "5 star review template generator",
      "google review likhne wala ai tool free",
      "sample 5 star review for restaurant salon bakery",
      "ai google review draft generator",
      "customer review generator tool free",
      "best free google review writer for local shop",
    ],
  },
  {
    serviceId: 12,
    serviceName: "Free GBP Audit",
    targetUrl: "/google-business-profile-ranking",
    keywords: [
      "free google business profile audit tool",
      "gbp audit tool free india",
      "google my business profile score checker",
      "free local seo audit for google maps",
      "google business profile checklist india",
      "google maps ranking checker free india",
      "how to check google business profile health",
      "gbp suspension and video verification help india",
      "google business profile competitor spam report",
      "google maps par rank kyu nahi ho raha check",
    ],
  },
]

export const GSC_MASTER_KEYWORDS: GscTrackedKeyword[] = SERVICE_KEYWORD_GROUPS.flatMap((group) =>
  group.keywords.map((keyword) => ({
    serviceId: group.serviceId,
    serviceName: group.serviceName,
    targetUrl: group.targetUrl,
    keyword,
  }))
)

export const GSC_SERVICE_SUMMARIES = SERVICE_KEYWORD_GROUPS.map(({ serviceId, serviceName, targetUrl }) => ({
  serviceId,
  serviceName,
  targetUrl,
}))
