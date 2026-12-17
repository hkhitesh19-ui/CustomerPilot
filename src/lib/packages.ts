export const packageColumns = ["Mini", "Starter", "Business", "Pro", "E-com", "3D"];

export type CompareRow = { feature: string; values: string[] };

export const comparisonSections: { id: string; title: string; rows: CompareRow[]; note?: string }[] = [
  {
    id: "design",
    title: "Website design & pages",
    rows: [
      {
        feature: "Christmas price",
        values: ["₹999", "₹2,999", "₹4,999", "₹7,999", "₹14,999", "₹34,999"],
      },
      {
        feature: "Pages / structure",
        values: [
          "1 page",
          "3–5 pages",
          "7–9 pages",
          "8–12 pages",
          "Up to 15 pages + products",
          "3–5 sections",
        ],
      },
      {
        feature: "Design level",
        values: ["Basic", "Standard", "Professional", "Advanced", "Advanced store", "Custom 3D"],
      },
      { feature: "Professional design", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      { feature: "Mobile responsive", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      { feature: "Tablet responsive", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      { feature: "Desktop responsive", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      { feature: "Landing page", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      {
        feature: "Fast loading structure",
        values: ["Yes", "Yes", "Yes", "Yes", "Optimized", "Optimized"],
      },
    ],
  },
  {
    id: "management",
    title: "Business & website management",
    rows: [
      { feature: "Contact / enquiry form", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      { feature: "WhatsApp integration", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      {
        feature: "Click-to-call",
        values: ["Add-on", "Add-on", "Add-on", "Add-on", "Yes", "Add-on"],
      },
      { feature: "Social media links", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      { feature: "Google Maps", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      { feature: "Image gallery", values: ["No", "Yes", "Yes", "Yes", "Yes", "Add-on"] },
      { feature: "CMS admin panel", values: ["No", "No", "Yes", "Yes", "Yes", "Add-on"] },
      { feature: "Content management", values: ["No", "No", "Yes", "Yes", "Yes", "Add-on"] },
      { feature: "Image management", values: ["No", "No", "Yes", "Yes", "Yes", "Add-on"] },
      { feature: "Enquiry management", values: ["No", "No", "Yes", "Yes", "Yes", "Add-on"] },
      {
        feature: "Gallery management",
        values: ["No", "No", "Yes", "Yes", "Add-on", "No"],
      },
      { feature: "Blog management", values: ["No", "No", "Add-on", "Yes", "Yes", "Add-on"] },
    ],
  },
  {
    id: "seo",
    title: "SEO & security",
    rows: [
      { feature: "Basic SEO setup", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      { feature: "SEO-friendly URLs", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      { feature: "SSL certificate", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
      {
        feature: "Security setup",
        values: ["Basic", "Basic", "Standard", "Advanced", "Advanced", "Advanced"],
      },
      {
        feature: "Website backup",
        values: ["Add-on", "Add-on", "Add-on", "Monthly", "Included", "Add-on"],
      },
    ],
  },
  {
    id: "ecommerce",
    title: "E-commerce features",
    note: "E-commerce is a single-seller store. The owner manages products and categories from the admin panel.",
    rows: [
      {
        feature: "Product catalog",
        values: ["No", "No", "No", "Up to 50", "Unlimited", "Add-on"],
      },
      {
        feature: "Product categories",
        values: ["No", "No", "No", "Enquiry-based", "Unlimited", "Add-on"],
      },
      {
        feature: "Product search & filters",
        values: ["No", "No", "No", "Add-on", "Yes", "Add-on"],
      },
      { feature: "Shopping cart", values: ["No", "No", "No", "Add-on", "Yes", "Add-on"] },
      { feature: "Checkout system", values: ["No", "No", "No", "Add-on", "Yes", "Add-on"] },
      {
        feature: "Online payment gateway",
        values: ["No", "No", "No", "Add-on", "Yes", "Add-on"],
      },
      { feature: "Cash on delivery (COD)", values: ["No", "No", "No", "Add-on", "Yes", "Add-on"] },
      {
        feature: "Shipping / courier integration",
        values: ["No", "No", "No", "Add-on", "Yes", "Add-on"],
      },
      {
        feature: "Customer registration / login",
        values: ["No", "No", "No", "Add-on", "Yes", "Add-on"],
      },
      { feature: "Customer management", values: ["No", "No", "No", "Add-on", "Yes", "Add-on"] },
      { feature: "Order management", values: ["No", "No", "No", "Add-on", "Yes", "Add-on"] },
      {
        feature: "Inventory / stock management",
        values: ["No", "No", "No", "Add-on", "Yes", "Add-on"],
      },
      { feature: "Discounts & coupons", values: ["No", "No", "No", "Add-on", "Yes", "Add-on"] },
      { feature: "Order tracking", values: ["No", "No", "No", "Add-on", "Yes", "Add-on"] },
      {
        feature: "Wishlist",
        values: ["No", "No", "No", "Add-on", "Add-on", "Add-on"],
      },
      {
        feature: "Reviews & ratings",
        values: ["No", "No", "No", "Add-on", "Add-on", "Add-on"],
      },
      {
        feature: "Customer invoice generation",
        values: ["No", "No", "No", "Add-on", "Yes", "Add-on"],
      },
      {
        feature: "Click-to-call",
        values: ["Add-on", "Add-on", "Add-on", "Add-on", "Yes", "Add-on"],
      },
      {
        feature: "Click-to-WhatsApp",
        values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
      },
      {
        feature: "Admin login / dashboard",
        values: ["No", "No", "Yes", "Yes", "Yes", "Add-on"],
      },
      {
        feature: "Backup",
        values: ["Add-on", "Add-on", "Add-on", "Monthly", "Included", "Add-on"],
      },
    ],
  },
];

export const threeDFeatures = [
  "Custom 3D website design",
  "Interactive 3D elements",
  "3D product visualization (up to 3 models)",
  "3D animation & effects",
  "Interactive scrolling effects",
  "3D object rotation",
  "WebGL / Three.js development",
  "Mobile responsive 3D design",
  "Performance optimization",
  "Contact & WhatsApp integration",
  "Basic SEO setup",
];

export const hostingRows: CompareRow[] = [
  {
    feature: "Free domain (.com / .in)",
    values: ["Not included", "Not included", "Not included", "1 year", "1 year", "Not included"],
  },
  {
    feature: "Free hosting",
    values: ["3 months", "Confirmed in quotation", "6 months", "12 months", "12 months", "6 months"],
  },
  { feature: "SSL certificate", values: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes"] },
  {
    feature: "Bug-fix support",
    values: [
      "7 days",
      "Confirmed in quotation",
      "30 days",
      "3 months",
      "6 months",
      "3 months",
    ],
  },
  {
    feature: "Website backup",
    values: ["Add-on", "Add-on", "Add-on", "Monthly", "Included", "Add-on"],
  },
  {
    feature: "Delivery timeline",
    values: [
      "3–5 working days",
      "Confirmed in quotation",
      "7–10 working days",
      "12–15 working days",
      "3–4 weeks",
      "4–6 weeks",
    ],
  },
];

export const renewalRates = [
  { label: "Domain renewal (.com / .in)", price: "Actual cost + ₹200 handling" },
  { label: "Shared hosting renewal", price: "₹3,000 / year" },
  { label: "Website backup setup", price: "₹1,000 / year" },
];

export const maintenanceRates = [
  { label: "Annual maintenance — Business", price: "₹999 / month" },
  { label: "Annual maintenance — Professional", price: "₹1,999 / month" },
  { label: "Annual maintenance — E-commerce", price: "₹2,999 / month" },
  { label: "Change requests / content updates", price: "₹500 / hour" },
];

export const addOnGroups = [
  {
    title: "Website & content add-ons",
    items: [
      { label: "Extra static page", price: "₹500 / page" },
      { label: "Blog module (Business / 3D)", price: "₹1,500" },
      { label: "CMS admin panel (3D)", price: "₹4,000" },
      { label: "Multi-language support", price: "₹3,000 / language" },
      { label: "Content writing", price: "₹500 / page" },
      { label: "Logo design", price: "₹1,500" },
      { label: "Website backup setup", price: "₹1,000 / year" },
      { label: "Advanced SEO (on-page, 10 keywords)", price: "₹3,000" },
    ],
  },
  {
    title: "E-commerce add-ons",
    items: [
      { label: "Cart & checkout (Professional)", price: "₹6,000" },
      { label: "Payment gateway integration (Razorpay / PayU / Cashfree)", price: "₹2,500" },
      { label: "Customer login & accounts", price: "₹2,000" },
      { label: "Shipping aggregator integration (Shiprocket etc.)", price: "₹3,500" },
      { label: "Wishlist", price: "₹1,500" },
      { label: "Reviews & ratings", price: "₹2,000" },
      { label: "Invoice generation", price: "₹2,000" },
      { label: "Bulk product upload", price: "₹1,000 / 100 products" },
    ],
  },
  {
    title: "3D website add-ons",
    items: [
      { label: "Additional 3D model integration", price: "₹3,000 / model" },
      { label: "3D model creation (by us)", price: "From ₹5,000 / model" },
      { label: "360° product view", price: "From ₹5,000 / product" },
      { label: "Product configurator", price: "Quoted separately" },
      { label: "Additional custom 3D animations", price: "Quoted separately" },
      { label: "3D e-commerce functionality", price: "Quoted separately" },
    ],
  },
];

export const paymentTerms = [
  { label: "Mini / Starter / Business", price: "100% advance" },
  { label: "Professional", price: "50% advance + 50% before go-live" },
  { label: "E-commerce / 3D Interactive", price: "40% advance + 30% at design approval + 30% before go-live" },
];

export const revisionTerms = [
  { label: "Mini", price: "1 round" },
  { label: "Starter / Business / Professional", price: "2 rounds" },
  { label: "E-commerce / 3D Interactive", price: "3 rounds" },
];

export const termsSections: { title: string; points: string[] }[] = [
  {
    title: "Offer & pricing",
    points: [
      "Christmas offer prices are valid for orders confirmed with the required advance payment between 15 and 31 December 2026.",
      "All prices are in Indian Rupees (INR) and exclusive of 18% GST.",
      "Offers cannot be combined with other discounts or coupons.",
      "The selected package includes only the features specifically listed in its description.",
    ],
  },
  {
    title: "Scope of work",
    points: [
      "Website development is limited to the features included in the selected package.",
      "Any feature marked as an add-on or not listed in the package will be charged separately.",
      "Additional pages, functionalities, integrations and design changes are treated as change requests.",
      "Additional work is quoted and approved before implementation.",
      "E-commerce is a single-seller store; marketplace or multi-vendor functionality is not included.",
    ],
  },
  {
    title: "Delivery timeline",
    points: [
      "Delivery timelines depend on the selected package.",
      "Timelines begin after advance payment and receipt of all required content.",
      "Delays in receiving content, feedback or approvals from the client may extend the delivery timeline.",
      "The client must provide text, images, logos and product information on time.",
      "The e-commerce five-working-day handover is a target after final approval and receipt of all inputs; the full development timeline remains the package timeline.",
    ],
  },
  {
    title: "Client responsibilities",
    points: [
      "The client provides text, images, logos, product data and other required materials.",
      "For 3D projects, the client provides suitable 3D models or reference material unless model creation is purchased separately.",
      "The client confirms that all supplied materials are owned or properly licensed.",
      "We are not responsible for copyright issues related to client-supplied material.",
      "If required content is not received within 30 days of project commencement, the project may be paused.",
      "For e-commerce, the client provides product information, pricing, stock details, shipping rules, business details and payment gateway / KYC information.",
    ],
  },
  {
    title: "Revisions",
    points: [
      "One revision round means one consolidated set of changes to the approved design or content.",
      "A complete redesign after design approval is treated as a new project.",
      "Additional revisions may incur extra charges.",
    ],
  },
  {
    title: "Domain, hosting & renewals",
    points: [
      "Included domain and hosting are valid only for the duration specified in the selected package.",
      "Domain and hosting renewals are the client's responsibility.",
      "Hosting renewal is ₹3,000 per year for the standard shared hosting plan.",
      "Domain renewal is charged at actual cost plus ₹200 handling.",
      "Hosting is subject to fair-use limits.",
      "Failure to renew domain or hosting may result in service suspension.",
      "Unlimited product and category listing is subject to hosting resources and fair use; it does not mean unlimited storage or bandwidth.",
    ],
  },
  {
    title: "Support & maintenance",
    points: [
      "Bug-fix support is provided for the period mentioned in the selected package.",
      "Support covers errors and bugs in the delivered work.",
      "New features, design changes, content updates, extra product uploads and additional functionality are not included in free bug-fix support.",
      "Third-party plugin, API, payment gateway and service changes are outside the included bug-fix scope.",
      "Additional maintenance can be purchased through the AMC plans.",
    ],
  },
  {
    title: "Third-party costs",
    points: [
      "Payment gateway transaction fees, SMS and email service charges, courier and shipping charges are not included.",
      "Premium plugins, themes, stock images, paid fonts and third-party subscriptions are not included.",
      "3D asset licenses, external model purchases and hosting upgrades beyond the included plan are not included.",
      "Payment gateway and courier accounts, including required KYC, must be opened by the client.",
    ],
  },
  {
    title: "Ownership & handover",
    points: [
      "After full payment, the client owns the website design and original content created specifically for the project.",
      "Source code and admin credentials are handed over after full payment and completion of the agreed handover checklist.",
      "Third-party libraries, frameworks, plugins and software remain subject to their respective licenses.",
      "We may showcase completed projects in our portfolio unless the client requests otherwise in writing.",
    ],
  },
  {
    title: "Refunds & cancellation",
    points: [
      "Advance payments are non-refundable once development work has started.",
      "If the client cancels after design or development work begins, charges may apply for work already completed.",
      "Purchased add-ons and renewal services are non-refundable.",
      "Any approved refund is handled according to the agreed project terms and applicable law.",
    ],
  },
  {
    title: "Limitation of liability",
    points: [
      "We do not guarantee specific search engine rankings, website traffic, sales or leads.",
      "Website performance may depend on hosting, third-party services and external factors.",
      "Liability is limited to the amount paid for the project, subject to applicable law.",
    ],
  },
  {
    title: "Jurisdiction",
    points: [
      "These terms are governed by the laws of India.",
      "Disputes are subject to the jurisdiction of the competent courts in Vadodara, Gujarat, India.",
    ],
  },
];
