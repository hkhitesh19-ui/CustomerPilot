// CustomerPilot — Smart Keyword Control Engine & Grounding Matrix
// Covers all 10 core business categories with 50 Allowed (Whitelist) + 50 Strictly Banned (Blacklist) definitions.

export interface CategoryPreset {
  id: string;
  label: string;
  gbpCategory: string;
  audiencePersona: "All_Neutral" | "Female_Only" | "Male_Only" | "Family_Kids" | "Couples_Friends" | "Pet_Owner" | "Dental_Patient";
  serviceMode: string;
  seoEntities: string[];      // Allowed: SEO (Products / Entities / Services) ~50 items
  aeoAnswers: string[];       // Allowed: AEO (Voice / Answers / Practical Solutions)
  geoContext: string[];       // Allowed: GEO (Context, Vibe, Occasion, Price Sentiment)
  blacklist: string[];        // Strictly Not Allowed (Blacklist) ~50 items
}

export interface AutoExtractedKeywordsPackage {
  coreGeo: string[];
  commercial: string[];
  services: string[];
  catchmentLandmarks: string[];
  voiceAeoQuestions: string[];
  semanticReviewPhrases: string[];
}

export interface KeywordProfile {
  categoryKey: string;
  businessName: string;
  gbpPrimaryCategory: string;
  city: string;
  localityLandmarks: string[];
  audiencePersona: "All_Neutral" | "Female_Only" | "Male_Only" | "Family_Kids" | "Couples_Friends" | "Pet_Owner" | "Dental_Patient";
  serviceMode: string;
  allowedSeoEntities: string[];
  allowedAeoAnswers: string[];
  allowedGeoContext: string[];
  strictlyNotAllowed: string[];
  heroProducts?: string[];
  heroServices?: string[];
  autoExtractedKeywords?: AutoExtractedKeywordsPackage;
  pastPublicReviews?: string[];
}

export const MASTER_KEYWORD_PRESETS: Record<string, CategoryPreset> = {
  beauty_parlour: {
    id: "beauty_parlour",
    label: "Beauty Parlor (Ladies Only)",
    gbpCategory: "Beauty Salon / Make-up Artist",
    audiencePersona: "Female_Only",
    serviceMode: "Appointment + Walk-in (Female Staff Only)",
    seoEntities: [
      "HD Bridal makeup", "Engagement makeup", "Party makeup", "Saree draping", "Bridal hair updo",
      "O3+ bridal facial", "Hydra facial", "Gold glow facial", "Herbal facial", "Fruit facial",
      "D-Tan pack", "Charcoal peel-off mask", "Skin polishing", "Face cleanup", "Herbal bleach",
      "Painless eyebrow threading", "Upper lip threading", "Forehead threading", "Chin threading", "Full face threading",
      "Rica waxing", "Chocolate waxing", "Honey wax", "Full arms waxing", "Full legs waxing",
      "Underarms waxing", "Bikini waxing", "L'Oreal hair spa", "Matrix hair spa", "Keratin treatment",
      "Hair smoothening", "Hair botox treatment", "Hair rebonding", "Hair wash & blowdry", "Global hair color",
      "Balayage highlights", "Layer haircut", "Feather haircut", "Step haircut", "Laser haircut",
      "Straight haircut", "Split-end trimming", "Manicure", "Pedicure", "Nail art",
      "Gel nail polish", "Nail extensions", "Pre-bridal package", "Body polishing", "Certified beautician academy course"
    ],
    aeoAnswers: [
      "100% female staff with full privacy", "Light hand painless threading experience", "Original branded skin cosmetics used",
      "Long-lasting non-cakey bridal makeup base", "Transparent rate card without hidden charges", "Sterilized tools and disposable sheets used",
      "Prior appointment booking on WhatsApp", "Calm and peaceful private salon cabin"
    ],
    geoContext: [
      "Natural wedding glow for daylight photography", "Quick evening waxing for working women", "Friendly parlor didi and attentive staff",
      "Affordable bridal makeup package in area", "Clean hygienic AC salon setup"
    ],
    blacklist: [
      "Men haircut", "Beard trim", "Beard styling", "Clean shave", "Men grooming", "Boy haircut",
      "Fade haircut", "Barber shop", "Shaving foam", "Beard oil", "Male staff", "Unisex seating",
      "Doorstep delivery", "Midnight delivery", "Home delivery", "Parcel", "Online order", "Courier",
      "Packaging box", "Live cake counter", "Cake", "Birthday cake", "Pastry", "Truffle", "Brownie",
      "Bread", "Pav", "Cookies", "Biscuits", "Muffins", "Cupcakes", "Khari", "Puffs",
      "Samosa", "Chai", "Tea", "Masala chai", "Coffee", "Cold coffee", "Food", "Dinner",
      "Lunch", "Thali", "Dosa", "Pizza", "Burger", "Car wash", "Ceramic coating", "Bike puncture", "Tailoring stitching",
      "Pet", "Puppy", "Dog", "Cat", "Kitten", "Pet grooming", "Veterinary", "Animal hospital", "Pet clinic"
    ]
  },

  bakery: {
    id: "bakery",
    label: "Cake Shop & Bakery",
    gbpCategory: "Cake shop / Bakery",
    audiencePersona: "All_Neutral",
    serviceMode: "Online Delivery + Takeaway",
    seoEntities: [
      "Chocolate truffle cake", "Dutch truffle cake", "Custom theme cake", "100% pure eggless cake", "Live cake making",
      "Fresh fruit cake", "Red velvet cake", "Rasmalai cake", "Photo print edible cake", "Pinata cake with hammer",
      "Kids 1st birthday cake", "2-tier wedding anniversary cake", "Black forest cake", "Pineapple gateau", "Belgian dark chocolate cake",
      "Blueberry cheesecake", "Hazelnut crunch cake", "KitKat gems cake", "Barbie doll fondant cake", "Car theme cake",
      "Cricket theme cake", "Heart shape cake", "Tiered fondant structure", "Soft spongy cake base", "Freshly whipped cream",
      "Eggless pastry slice", "Chocolate walnut brownie", "Cupcake hamper", "Custom name piping", "Midnight surprise cake delivery",
      "On-time doorstep cake delivery", "Safe damage-free box packaging", "Cake knife and candles included", "Chilled temperature delivery", "Fast 1-hour urgent cake delivery",
      "Custom flavor pairing", "Seasonal fresh mango cake", "Fresh strawberry cream cake", "Biscoff lotus cheesecake", "Ferrero Rocher truffle cake",
      "Nutella drip cake", "Rich cocoa layers", "Clean hygienic bakery counter", "Pre-order custom designer cake", "Half kg birthday cake",
      "1 kg celebration cake", "Number celebration cake", "Alphabet monogram cake", "Fondant figurine topper", "Melt in mouth sponge"
    ],
    aeoAnswers: [
      "100% pure vegetarian eggless cake guarantee", "Midnight doorstep surprise delivery exactly on time", "Urgent 1-hour fast cake preparation",
      "Freshly baked live in front of eyes", "Balanced sweetness with light fresh cream", "Safe sealed box packaging with zero tilt or melt"
    ],
    geoContext: [
      "Kids birthday celebration surprise", "Anniversary romantic treat for couple", "Best fresh bakery in locality",
      "Dependable cake delivery in city", "Reasonable pricing compared to market"
    ],
    blacklist: [
      "White bread", "Brown bread", "Pav", "Burger buns", "Cookies", "Biscuits", "Butter cookies",
      "Khari", "Toast", "Veg puff", "Paneer puff", "Puff pastry", "Samosa", "Kachori",
      "Dine-in table seating", "Restaurant tables", "Chai", "Tea", "Coffee", "Cold drinks", "Lunch thali",
      "Dinner food", "Dal makhani", "Paneer butter masala", "Gujarati thali", "Dosa", "Idli", "Pizza",
      "Burger", "Non-veg", "Egg cake", "Chicken", "Mutton", "Haircut", "Beard trim", "Facial",
      "Makeup", "Waxing", "Threading", "Salon", "Car wash", "Ceramic coating", "Clothes", "Kurtis",
      "Footwear", "Medicines", "Grocery ration", "Mobile repair", "Laptop", "Alcohol", "Beer", "Wine"
    ]
  },

  restaurant: {
    id: "restaurant",
    label: "Restaurant (Family Dining & North Indian)",
    gbpCategory: "Restaurant",
    audiencePersona: "Family_Kids",
    serviceMode: "Dine-in + Parcel",
    seoEntities: [
      "Dal makhani", "Paneer butter masala", "Kadhai paneer", "Paneer tikka masala", "Amritsari kulcha with chole",
      "Crispy garlic naan", "Butter naan", "Tandoori roti", "Sweet lassi", "Salted chaas",
      "Veg dum biryani", "Jeera rice with dal tadka", "Hara bhara kabab", "Crispy corn", "Paneer chilli dry",
      "Veg spring roll", "Mushroom tikka", "Malai kofta", "Mix veg sabzi", "Kaju curry",
      "Special unlimited thali", "Family AC dining hall", "Clean table setup", "Sparkling clean cutlery", "Quick attentive table service",
      "Less oily homestyle gravy", "Authentic tandoori charcoal aroma", "Gulab jamun", "Sizzling brownie with vanilla ice cream", "Sweet corn soup",
      "Hot and sour soup", "Boondi raita", "Roasted papad", "Masala papad", "Fresh green salad",
      "Large family seating", "Comfortable sofa seating", "100% pure vegetarian kitchen", "Jain food without onion and garlic", "Fast parcel takeaway counter",
      "Weekend family dinner spot", "Polite and courteous serving staff", "Generous food portions", "Transparent billing with GST", "Birthday party dining hall",
      "Kitty party gathering", "Weekend feast with relatives", "Authentic Punjabi flavors", "Warm Indian hospitality", "Quick seating even in rush"
    ],
    aeoAnswers: [
      "100% pure vegetarian family restaurant", "Jain food without onion or garlic available", "Fast parcel and takeaway service",
      "Large family tables and comfortable sofa seating", "Hygienic open kitchen standards", "Air-conditioned dining hall"
    ],
    geoContext: [
      "Authentic North Indian taste", "Generous portion sizes for 3-4 people", "Best weekend family dinner restaurant in area",
      "Homestyle cooking without excessive artificial color", "Dependable table service during peak hours"
    ],
    blacklist: [
      "Chicken", "Mutton", "Fish", "Prawns", "Egg dishes", "Non-veg curry", "Tandoori chicken",
      "Butter chicken", "Meat biryani", "Gujarati thali", "Dhokla", "Khaman", "Undhiyu", "South Indian idli",
      "Dosa", "Medu vada", "Sambar vada", "Alcohol", "Beer", "Wine", "Whiskey", "Bar counter",
      "Cocktails", "Hookah", "Sheesha", "Smoking room", "Self-service buffet", "Haircut", "Facial",
      "Waxing", "Salon", "Beauty parlour", "Cake delivery", "Custom theme cake", "Pastry", "Car wash",
      "Ceramic coating", "Clothes", "Kurtis", "Footwear", "Pharmacy", "Medicines", "Grocery ration", "Mobile repair"
    ]
  },

  salon_men: {
    id: "salon_men",
    label: "Salon - Men / Unisex",
    gbpCategory: "Hair Salon / Barber Shop",
    audiencePersona: "Male_Only",
    serviceMode: "Walk-in + Appointment",
    seoEntities: [
      "Skin fade haircut", "Low taper fade", "Mid fade cut", "Beard styling & shaping", "Precision beard trim",
      "Clean razor shave", "Mustache trimming & shaping", "De-tan face pack", "Charcoal peel face mask", "Relaxing head massage with oil",
      "L'Oreal hair spa treatment", "Anti-dandruff hair treatment", "Hair smoothening", "Keratin protein treatment", "Global hair color for men",
      "Beard color touchup", "Hair wash & blowdry styling", "Matte hair wax styling", "Kids boy haircut", "Face bleach for men",
      "Scrubbing & exfoliation", "Clean neck shave", "Sterilized scissors used", "Fresh disposable neck towel", "Sanitized clipper blades",
      "Comfortable reclining barber chair", "Chilled AC waiting lounge", "Experienced male hair stylist", "Zero product upselling pressure", "Exact haircut matching reference photo",
      "Clean hygienic floor", "Transparent grooming rate card", "Sunday morning grooming routine", "Pre-wedding groom styling package", "Sharp beard contour lines",
      "Hot towel clean shave", "Cooling aftershave splash", "Painless ear and nose hair waxing", "Professional hair styling dryer", "Invigorating scalp massage",
      "Beard softener serum application", "Skin brightening pack", "Quick 20-minute express service", "Appointment and walk-in support", "Genuine competitive pricing",
      "Modern salon mirror lighting", "Friendly barber interaction", "Zero waiting weekday service", "Courteous styling team", "Trendy aesthetic youth haircuts"
    ],
    aeoAnswers: [
      "Sterilized tools and fresh disposable towel guarantee", "Walk-in service without long waiting times", "Experienced stylists who understand face structure",
      "Zero forced product upselling", "Exact styling as shown in phone photo"
    ],
    geoContext: [
      "Affordable men's grooming rates", "Clean AC cooling and pleasant ambiance", "Polite and respectful staff behavior",
      "Relaxing Sunday salon visit", "Best styling salon in locality"
    ],
    blacklist: [
      "Ladies bridal makeup", "Saree draping", "Ladies waxing", "Bikini waxing", "Threading for ladies",
      "Female haircut", "Ladies hair spa", "Baby girl ear piercing", "Mehendi", "Nail extensions",
      "Gel nails", "Doorstep delivery", "Midnight delivery", "Online parcel", "Food parcel", "Birthday cake",
      "Pastry", "Truffle", "Bread", "Cookies", "Chai", "Tea", "Coffee", "Dine-in dinner",
      "Dal makhani", "Punjabi thali", "Pizza", "Burger", "Car wash", "Underbody wash", "Ceramic coating",
      "Clothes", "Boutique", "Kurtis", "Lehenga", "Footwear", "Grocery", "Medicines", "Hospital",
      "Gym machines", "Mobile screen", "Bargaining", "Pet grooming", "Tattoo", "Alcohol", "Hookah",
      "Pet", "Puppy", "Dog", "Cat", "Kitten", "Veterinary", "Vet clinic", "Pet clinic", "Animal hospital"
    ]
  },

  cafe: {
    id: "cafe",
    label: "Cafe & Coffee Shop",
    gbpCategory: "Cafe / Coffee Shop",
    audiencePersona: "Couples_Friends",
    serviceMode: "Dine-in + Takeaway",
    seoEntities: [
      "Cold coffee", "Hazelnut frappe", "Hot cappuccino", "Cheese peri peri fries", "Grilled paneer sandwich",
      "White sauce penne pasta", "Virgin mojito", "Cheesy garlic bread", "Belgian chocolate waffle", "Iced caramel latte",
      "Sourdough artisanal pizza", "Peach iced tea", "Thick chocolate frappe", "Nachos with cheese dip", "Tandoori paneer burger",
      "Crispy french fries", "Chai latte", "Nutella pancake", "Blueberry smoothie", "Mint lemonade",
      "Cozy couple seating", "Fast Wi-Fi for laptop work", "Plug points at every table", "Aesthetic cafe decor", "Good background music playlist",
      "Peaceful work from cafe spot", "Comfortable sofa seating", "Student friendly budget cafe", "Late evening coffee hangout", "100% pure veg cafe snacks",
      "Clean hygienic washrooms", "Attentive cafe staff", "Quick order turnaround", "Instagrammable photo corners", "Outdoor smoking-free seating",
      "Cold beverage variety", "Artisan roasted coffee aroma", "Freshly baked cookies", "Cheese pull toast", "Espresso shot",
      "Mocha frappe", "Irish cold coffee", "Peri peri paneer wrap", "Crispy nuggets", "Cheesy melt sub",
      "Affordable coffee dates", "Quiet atmosphere for study", "Smooth digital billing", "Friendly barista interaction", "Chilled AC indoor seating"
    ],
    aeoAnswers: [
      "Fast Wi-Fi and power sockets for laptop work", "Late evening opening hours", "100% pure vegetarian cafe items",
      "Peaceful quiet seating for reading or calls", "Affordable student pricing"
    ],
    geoContext: [
      "Aesthetic ambiance for couples and dates", "Best evening hangout with college friends", "Cozy work spot in locality",
      "Decent volume background music", "Pocket-friendly beverage rates"
    ],
    blacklist: [
      "Hookah", "Sheesha", "Smoking zone", "Non-veg", "Egg items", "Alcohol", "Beer",
      "Hard liquor", "Full lunch thali", "Dinner thali", "Dal makhani", "Roti", "Buffet",
      "Haircut", "Facial", "Salon", "Car wash", "Clothes", "Grocery"
    ]
  },

  hotels: {
    id: "hotels",
    label: "Hotels & Stays",
    gbpCategory: "Hotel / Homestay",
    audiencePersona: "All_Neutral",
    serviceMode: "Check-in + Stay",
    seoEntities: [
      "Clean sanitized rooms", "Powerful AC cooling", "Sparkling clean washrooms", "Comfortable king bed", "High-speed free Wi-Fi",
      "Ample vehicle parking", "24-hour room service", "Hot water geyser", "Complimentary breakfast buffet", "Smooth lift facility",
      "Crisp clean bed linen", "Safe luggage storage", "Daily housekeeping service", "Mineral water bottles", "Tea and coffee maker in room",
      "24-hour front desk assistance", "Express check-in and check-out", "Quiet soundproof rooms", "Work desk and chair", "Large flat screen TV",
      "Safe for family and kids", "Budget friendly room tariff", "Safe for solo female travelers", "Couple friendly stay with valid ID", "Early check-in support",
      "Near railway station and airport", "Near city center and highway", "Walkable from market", "Courteous hotel reception staff", "Security guard and CCTV safety",
      "Executive suite room", "Deluxe AC room", "Interconnected family rooms", "Hygiene verified stay", "Clean towels and toiletries provided",
      "Smooth corporate billing", "Professional hotel management", "Pleasant lobby ambiance", "Transparent tariff without hidden taxes", "Prompt bell desk assistance",
      "Clean drinking water", "Power backup generator", "Taxi and cab booking support", "Peaceful transit stay", "Safe neighborhood",
      "Modern interior decor", "Clean wardrobe and locker", "Doctor on call support", "Prompt room cleaning", "Reliable transit accommodation"
    ],
    aeoAnswers: [
      "Late night 24-hour check-in support", "Safe for solo women travelers", "Couple friendly stay with original government IDs",
      "Early check-in accommodation upon request", "Located within 10 minutes of railway station"
    ],
    geoContext: [
      "Budget friendly family stay in city", "Peaceful business trip transit hotel", "Value for money room tariff",
      "Walkable distance from main market", "Safe family locality"
    ],
    blacklist: [
      "Swimming pool", "Bar", "Alcohol", "Liquor", "Gymnasium", "Spa massage", "Pet friendly",
      "Unmarried couples without ID", "Resort games", "Dormitory beds", "Hostel shared room"
    ]
  },

  gift_shop: {
    id: "gift_shop",
    label: "Gift Shop & Novelty Store",
    gbpCategory: "Gift Shop / Novelty Store",
    audiencePersona: "All_Neutral",
    serviceMode: "Walk-in + Customization",
    seoEntities: [
      "Customized photo mug", "LED acrylic photo frame", "Personalized wooden plaque", "Birthday gift hampers", "Anniversary couple gifts",
      "Soft toys & giant teddy bear", "Couple watches set", "Branded long-lasting perfumes", "Return gifts for kids birthday", "Corporate gift hampers",
      "Helium celebration balloons", "Greeting cards with emotional messages", "Customized keychain", "Photo collage wall clock", "Scented luxury candles",
      "Home decor showpieces", "Cute stationery items", "Explosion surprise gift box", "Customized crystal cube", "Valentine day gift collection",
      "Mother's day personalized gifts", "Father's day gift ideas", "Festive dry fruit boxes", "Handmade gift packing", "Same-day urgent customization",
      "Free attractive gift wrapping", "Bulk return gifts at wholesale price", "Clear HD photo printing on gifts", "Unique gift items under ₹500", "Affordable premium gifts under ₹1000",
      "Helpful shop owner suggestions", "Trendy Instagram-style novelty gifts", "Kids school water bottles and lunchboxes", "Desktop organizing showpieces", "Ceramic money bank",
      "Music carousel box", "Decorative fairy lights", "Personalized pen with name", "Passport cover with name tag", "Couple diary and pen combo",
      "Miniature caricature cutouts", "Birthday decoration props", "Anniversary banner and sash", "Baby shower gift sets", "Housewarming lucky bamboo and plants",
      "High quality photo printing", "Carefully bubble wrapped packing", "Polite and patient counter staff", "Vast collection of novelties", "Last minute emergency gift solution"
    ],
    aeoAnswers: [
      "Same-day urgent photo printing and gift customization", "Free beautiful gift wrapping service", "Wholesale rates for bulk return gifts",
      "High resolution photo clarity guarantee", "Gifts available across every budget tier"
    ],
    geoContext: [
      "Best local gift store for urgent celebrations", "Creative gift ideas suggested by owner", "Trendy variety for kids and couples",
      "Convenient street parking outside", "Reasonable pricing compared to mall gift shops"
    ],
    blacklist: [
      "Fresh flowers", "Real bouquets", "Real bakery cake", "Pastries", "Gold jewelry",
      "Silver bullion", "Clothing", "Garments", "Footwear", "Medicines", "Grocery"
    ]
  },

  clothing: {
    id: "clothing",
    label: "Garment Shop & Boutique",
    gbpCategory: "Clothing Store / Boutique",
    audiencePersona: "All_Neutral",
    serviceMode: "Walk-in Store",
    seoEntities: [
      "Pure cotton kurtis", "Festive partywear gowns", "Ethnic bridal lehengas", "Designer sarees", "Co-ord sets for women",
      "Denim jeans for men and women", "Formal and casual shirts", "Soft cotton kids wear", "Boys ethnic kurta pajama", "Girls party frocks",
      "Summer cotton collection", "Winter warm jackets and hoodies", "Anarkali suits", "Palazzo pant sets", "Chiffon and georgette dupattas",
      "Daily office wear kurtis", "College casual t-shirts", "Festive Diwali collection", "Wedding guest dresses", "All sizes from S to 5XL plus size",
      "Easy 7-day size exchange policy", "Color-fast fabric with zero bleeding", "Pre-shrunk fabric guarantee", "Clean and spacious trial rooms", "Full-length lighted mirrors",
      "Transparent fixed price tags", "Patient staff shows multiple designs", "No pushy sales behavior", "Latest trending Instagram fashion", "Premium export quality stitching",
      "Breathable summer fabrics", "Traditional silk sarees", "Casual daily loungewear", "Nightwear cotton sets", "Boys cotton t-shirts and shorts",
      "Girls festive lehenga choli", "Comfortable fitting for all body types", "Neat organized clothing racks", "Air-conditioned shopping showroom", "Smooth digital billing",
      "Eco-friendly shopping bags", "Polite sales assistance", "Value for money family shopping", "New arrivals every week", "Festive seasonal discounts",
      "Durable fabric and stitching", "Genuine branded apparel", "Comfortable cotton inner lining", "Easy exchange without hassle", "Dependable family clothing store"
    ],
    aeoAnswers: [
      "All sizes from S to 5XL plus size available", "Smooth size exchange without argument", "Quality fabric that does not bleed color",
      "Clean private trial rooms with full length mirrors", "Transparent pricing without bargaining hassles"
    ],
    geoContext: [
      "Best family clothing showroom in area", "Extensive festive collection for weddings and festivals", "Patient staff helping elders and kids",
      "Value for money shopping with reliable fabric quality", "Centrally located with easy parking"
    ],
    blacklist: [
      "Custom tailoring from raw cloth", "Rental wedding clothes", "Footwear", "Shoes", "Bargaining",
      "Used second hand clothes", "Food", "Bakery", "Salon", "Car wash", "Grocery"
    ]
  },

  saree_palace: {
    id: "saree_palace",
    label: "Silk Saree Palace & Ethnic Wear",
    gbpCategory: "Saree shop / Silk Store / Bridal & Ethnic Wear",
    audiencePersona: "Female_Only",
    serviceMode: "Air-Conditioned Showroom Walk-in & Bridal Consultation",
    seoEntities: [
      // Hero Services (First 10)
      "Bridal saree draping demo",
      "Wedding saree consultation",
      "Custom blouse matching & contrast styling",
      "Pure silk & zari quality authentication",
      "Festive wardrobe styling",
      "Family wedding trousseau planning",
      "Patient staff showcasing exclusive variety",
      "Saree fall pico & finishing service",
      "Bridal lehenga fitting & trial",
      "VIP saree selection counter",

      // Hero Products (Next 10)
      "Pure Pethapur silk sarees",
      "Rajwadi wedding sarees",
      "Pure Kanjivaram silk sarees",
      "Banarasi silk sarees",
      "Designer bridal chaniya choli",
      "Traditional Bandhani sarees",
      "Pure Patola sarees",
      "Gharchola wedding sarees",
      "Dola silk designer sarees",
      "Organza floral & zari sarees",

      // Additional High-Intent SEO Entities
      "Handloom Tussar silk sarees",
      "Paithani silk sarees",
      "Festive party wear sarees",
      "Pure georgette & chiffon sarees",
      "Ready-to-wear pre-draped sarees",
      "Semi-silk celebration sarees",
      "Printed daily wear sarees",
      "Embroidered festive lehengas",
      "Zari border tissue sarees",
      "Silk blend festive sarees",
      "Bridal trousseau saree hamper",
      "Exclusive festive collection",
      "Traditional Gujarati Rajwadi sarees",
      "Pure linen sarees",
      "Chanderi silk sarees",
      "Authentic handblock print sarees",
      "Kalamkari silk sarees",
      "Heavy pallu bridal sarees",
      "Contrast border festive sarees",
      "Rich pallu wedding sarees",
      "Muted pastel designer sarees",
      "Royal velvet blouse fabrics",
      "Unstitched designer suit pieces",
      "Ethnic party wear gowns",
      "Festive Dupattas and stoles",
      "Spacious air-conditioned showroom",
      "Polite and helpful sales staff",
      "No rush relaxed shopping",
      "Fixed transparent pricing",
      "Family friendly seating lounge",
      "Authentic silk mark guarantee",
      "Wide color palette options",
      "New festival arrivals every week",
      "Wedding guest styling support",
      "Convenient Manjalpur location"
    ],
    aeoAnswers: [
      "Authentic Pethapur craft and pure silk sarees with genuine zari work",
      "Patient and attentive staff who show dozens of sarees without rush",
      "Extensive bridal and wedding collection for whole family shopping",
      "Transparent fixed pricing with premium fabric guarantee",
      "Spacious air-conditioned showroom with comfortable seating in Manjalpur Vadodara"
    ],
    geoContext: [
      "Best saree showroom in Manjalpur Vadodara for wedding shopping",
      "Famous Pethapur Vala silk saree collection in Vadodara",
      "Family festive shopping destination with ample variety",
      "Affordable to luxury wedding sarees for bride and family",
      "Central Manjalpur location with convenient parking"
    ],
    blacklist: [
      "Puppy", "Dog", "Cat", "Kitten", "Pet", "Vaccination", "Deworming", "Veterinary", "Vet doctor", "Animal clinic", "Parvovirus", "Tick flea", "Pet food", "Pet grooming", "Spaying",
      "Doctor", "Hospital", "Clinic", "Dental", "Root canal", "Teeth", "Medicine", "Prescription", "Patient", "Fever", "Surgery",
      "Cake", "Bakery", "Pastry", "Burger", "Pizza", "Biryani", "Food", "Delivery", "Parcel", "Zomato", "Swiggy",
      "Car wash", "Ceramic coating", "Mechanic", "Engine oil", "Bike puncture", "Barber shop", "Men haircut", "Shaving"
    ]
  },

  optical_store: {
    id: "optical_store",
    label: "Optician, Eyewear & Spectacles",
    gbpCategory: "Optician / Optical Store / Eyewear & Sunglasses",
    audiencePersona: "All_Neutral",
    serviceMode: "Store Walk-in & Eye Testing Consultation",
    seoEntities: [
      // Hero Services (First 10)
      "Computerized eye testing",
      "Power prescription checking",
      "Progressive lens fitting",
      "Frame styling consultation",
      "Blue-cut anti-glare lens fitting",
      "Contact lens trial & training",
      "Spectacle frame repair & adjustment",
      "Zero-power gaming glasses consultation",
      "Rimless frame fitting & alignment",
      "Same-day emergency spectacle delivery",

      // Hero Products (Next 10)
      "Progressive multifocal lenses",
      "Blue-cut digital protection glasses",
      "Designer spectacle frames",
      "Branded polarized sunglasses",
      "Daily disposable contact lenses",
      "Photochromatic transition lenses",
      "Anti-reflective glare-free lenses",
      "Rimless titanium frames",
      "Reading glasses with case",
      "Eyewear cleaning spray & microfiber cloth",

      // Additional High-Search Entities
      "Computer glasses for screen eye strain",
      "Crizal anti-glare lenses",
      "Bifocal reading glasses",
      "Kids flexible unbreakable frames",
      "UV400 protection sunglasses",
      "High index thin lenses for high power",
      "Colour contact lenses with power",
      "Cat eye frames for women",
      "Aviator polarized sunglasses",
      "Wayfarer classic spectacle frames",
      "Acetate premium lightweight frames",
      "Night drive yellow anti-glare glasses",
      "Sports protective goggles with power",
      "Contact lens solution and cases",
      "Zero-power fashion spectacles",
      "Fast computerized auto-refractometer testing",
      "Experienced optometrist consultation",
      "Transparent lens pricing",
      "Prompt delivery within 24 hours",
      "Wide frame selection for all face shapes",
      "Affordable to luxury frame collections",
      "Precise optical lens alignment",
      "Air-conditioned optical showroom",
      "Helpful and polite staff",
      "Convenient Manjalpur Vadodara location"
    ],
    aeoAnswers: [
      "Accurate computerized eye testing done by certified experienced optometrists",
      "Huge collection of stylish frames, sunglasses, and high-quality blue cut lenses",
      "Specialized progressive lens fitting and fast 24-hour spectacle delivery",
      "Affordable to designer eyewear with transparent pricing and warranty",
      "Comfortable showroom with personalized frame selection guidance"
    ],
    geoContext: [
      "Best optical shop near me in Vadodara for eye testing and spectacles",
      "Famous optician in Manjalpur for progressive lenses and stylish frames",
      "Top rated eyewear store with computerized power checkup",
      "Affordable glasses and branded sunglasses store",
      "Convenient optical showroom with wide collection"
    ],
    blacklist: [
      "Cake", "Bakery", "Pastry", "Pastries", "Burger", "Pizza", "Biryani", "Food", "Delivery", "Parcel", "Zomato", "Swiggy",
      "Puppy", "Dog", "Cat", "Kitten", "Pet", "Vaccination", "Deworming", "Veterinary", "Vet doctor", "Animal clinic",
      "Dental", "Root canal", "Teeth", "Dentist", "Car wash", "Engine oil", "Barber shop", "Haircut", "Saree", "Dress"
    ]
  },

  supermarket: {
    id: "supermarket",
    label: "SuperMarket & Grocery Store",
    gbpCategory: "Supermarket / Grocery Store",
    audiencePersona: "Family_Kids",
    serviceMode: "Walk-in + WhatsApp Delivery",
    seoEntities: [
      "Monthly ration groceries", "Fresh morning vegetables and fruits", "Fresh daily dairy products", "Imported snacks and chocolates", "Premium dry fruits and nuts",
      "Household cleaning supplies", "Frozen snacks and peas", "Organic pulses and whole grains", "Pure edible cooking oils", "Aata and whole wheat flour",
      "Basmati rice varieties", "Spices and masala powders", "Tea powder and coffee beans", "Biscuits and breakfast cereals", "Instant noodles and pasta",
      "Personal hygiene toiletries", "Soaps and shampoos", "Detergent powders and liquids", "Kitchen paper and wipes", "Disinfectant floor cleaners",
      "WhatsApp list order home delivery", "Consistent discount below printed MRP", "Fast express billing counters", "No long queue waiting", "Convenient vehicle parking outside",
      "Fresh stock with long expiry dates", "Well-organized aisles and signage", "Clean sanitized shopping trolleys and baskets", "All daily household essentials under one roof", "Helpful staff carries bags to car",
      "Smooth UPI card and cash payments", "Transparent computerized bill with discounts shown", "Branded packaged food items", "Chilled beverages and dairy coolers", "Baby food and diapers section",
      "Puja samagri and essentials", "Snack namkeen varieties", "Gourmet sauces and spreads", "Bakery bread and butter stock", "Eco-friendly grocery bags",
      "Quick 2-hour doorstep delivery for elders", "Patient counter staff", "Zero expired stock guarantee", "Hygienic pest-controlled store", "Dependable neighborhood supermarket",
      "Wholesale rates on bulk grocery", "Friendly store manager assistance", "Air-conditioned shopping aisles", "Organized shelf labeling with prices", "Daily household savings"
    ],
    aeoAnswers: [
      "WhatsApp grocery list home delivery in 2 hours", "Discounts below MRP on packaged groceries", "Fast billing counters with minimal wait",
      "Long expiry dates on all items", "Convenient scooter and car parking"
    ],
    geoContext: [
      "Best neighborhood supermarket for monthly ration", "Wide variety of daily groceries under one roof", "Polite and helpful staff",
      "Spotless clean aisles and shopping carts", "Transparent billing with instant digital receipts"
    ],
    blacklist: [
      "Non-veg", "Meat", "Chicken", "Fish", "Pork", "Eggs", "Alcohol", "Beer", "Wine", "Cigarettes",
      "Tobacco", "Prescription medicines", "Electronics", "Furniture", "Clothes", "Salon", "Car wash"
    ]
  },

  car_wash: {
    id: "car_wash",
    label: "Car Wash & Detailing Service",
    gbpCategory: "Car Wash / Car Detailing Service",
    audiencePersona: "All_Neutral",
    serviceMode: "Drive-in + Detailing Bay",
    seoEntities: [
      "Snow foam exterior wash", "Deep interior vacuum cleaning", "High-pressure underbody wash", "Dashboard and trim polish", "Tyre dressing and alloy shine",
      "Machine rubbing and wax polish", "Ceramic coating protection", "AC vent sanitization", "Two-wheeler bike foam wash", "Water spot and stain removal",
      "Floor mat high-pressure washing", "Engine bay dust clean", "Scratch swirl mark reduction", "Windshield glass rain-repellent polish", "Interior roof dry cleaning",
      "Seat stain extraction", "Odor removal and cabin perfume spray", "Quick 30-minute express car wash", "Clean scratch-free microfiber towels used", "Hard water scale removal",
      "Comfortable air-conditioned customer lounge", "Transparent washing packages", "Honest inspection before handover", "Car looks showroom fresh after wash", "Mud and grime completely removed from wheel arches",
      "Door jambs cleaned properly", "No water streaks on glass", "Paint enhancement polishing", "Graphene coating option", "Leather seat nourishment",
      "Fabric seat deep shampooing", "Silencer rust protection spray", "Headlight restoration clarity", "Trained washing technicians", "High pressure industrial water jet",
      "pH neutral car shampoo used", "Safe for car paint and clear coat", "Convenient drive-in bay", "Easy access from main road", "Affordable wash packages",
      "Prompt service without long waiting", "Attention to hidden corners", "Bike chain clean and lube", "Matte paint safe washing", "Punctual delivery timing",
      "Honest staff without hidden upselling", "Great water pressure", "Sparkling clean car exterior", "Fresh smelling cabin", "Dependable auto detailing garage"
    ],
    aeoAnswers: [
      "Quick express 30-minute car foam wash", "Scratch-free wash with fresh clean microfiber cloths", "High-pressure underbody mud removal",
      "Comfortable waiting room with AC and Wi-Fi", "Transparent affordable package rates"
    ],
    geoContext: [
      "Car feels brand new after washing", "Honest detailing team checks every corner", "Best car foam wash garage in locality",
      "Convenient location on highway / main road", "Value for money auto spa"
    ],
    blacklist: [
      "Engine mechanical overhaul", "Transmission repair", "Denting and body painting", "Wheel alignment and balancing", "Tyre puncture repair",
      "Car audio music system installation", "Doorstep home wash", "Bakery", "Food", "Chai", "Salon", "Clothes", "Medicines"
    ]
  },

  saas_agency: {
    id: "saas_agency",
    label: "Software Company & Digital Marketing Agency (CustomerPilot)",
    gbpCategory: "Software Company / Marketing Agency",
    audiencePersona: "All_Neutral",
    serviceMode: "SaaS Software + Remote & On-Site Agency Operations",
    seoEntities: [
      "WhatsApp Digital Loyalty Card Software", "Smart AI Google Review Standee", "1-Click AI Owner Review Auto-Reply",
      "Google Business Profile Optimization Engine", "Local SEO Google Maps Rank Booster", "Acrylic Countertop QR Standee",
      "Smart Digital NFC Business Card", "Customer Retention Platform for Retailers", "Zomato Alternative Zero-Commission Ordering",
      "Automated Customer Winback WhatsApp Bot", "5-Star Review Velocity Booster", "Tabletop Standee for Billing Counter",
      "Paper Punch Card Digital Replacement", "Bakery Customer Retention Software", "Salon Appointment and Review Automation",
      "Restaurant VIP Loyalty Wallet", "Retail Repeat Footfall Engine", "Multi-Tenant Review Auto-Responder",
      "Google Maps Top 3 Pack Accelerator", "Organic Review Volume Booster", "Anti-Suspension GBP Compliance",
      "Verified Physical Signboard DBA Strategy", "Hyper-Local Triple Schema Integration", "B2B SaaS Growth Software",
      "Local Marketing Tech Platform", "Meta Cloud API WhatsApp Partner", "Google Cloud Verified Platform",
      "Zero App Download Loyalty Card", "1-Tap Contact Saving Digital Card", "VIP Customer Wallet Web App",
      "Instant UPI Zero Commission Payment QR", "Tax Invoice and Thermal Bill Generator", "Menu Bulk Excel CSV Ingestion",
      "AI Vision Menu Photo to Catalog", "Automated Birthday Anniversary Offers", "SuperAdmin Multi-Store Fleet Command",
      "Local Search Engine Optimization Agency", "Vadodara SaaS Software Company", "Indian Retail Digital Automation",
      "Real-Time WhatsApp Delivery Receipts", "Customer Stamp Card Web App", "Founder Loyalty Growth Bundle",
      "3-Day Free Trial No Credit Card", "Dedicated Agency Manager Support", "Transparent SaaS Subscription Pricing",
      "Enterprise Quota 300 QPM Google Access", "High Converting Retail Signage", "Competitor Keyword Redressal Service",
      "Google Local Pack Specialist", "Customer Retention ROI Calculator"
    ],
    aeoAnswers: [
      "CustomerPilot helps retail merchants double repeat footfall and 10x Google reviews",
      "Zero app download required — works seamlessly inside WhatsApp and mobile browsers",
      "Official Google Business Profile API compliance with zero account suspension risk",
      "Complete counter kit with custom branded acrylic tabletop QR standee delivered",
      "3-day full access free trial with instant 2-minute WhatsApp onboarding",
      "Automated AI owner auto-replies published directly to Google Maps"
    ],
    geoContext: [
      "Top rated software company in Vadodara Gujarat",
      "Trusted by leading bakeries, salons, cafes and retailers across India",
      "Proven 800%+ review growth case studies (Cake Connection, SSV Saloon)",
      "High converting retail customer retention technology",
      "Reliable local tech support team in Gujarat"
    ],
    blacklist: [
      "Cake", "Pastry", "Birthday cake", "Truffle", "Bread", "Puff", "Cookies", "Brownie",
      "Haircut", "Beard trim", "Fade cut", "Shave", "Bridal facial", "Hydra facial", "Waxing", "Threading", "Saree draping",
      "Dal makhani", "Paneer", "Butter naan", "Biryani", "Chicken", "Mutton", "Egg", "Thali", "Dosa", "Sambar",
      "Coffee", "Tea", "Cappuccino", "Burger", "Fries", "Pizza", "Alcohol", "Beer", "Wine",
      "Car foam wash", "Ceramic coating", "Tyre puncture", "Engine repair", "Mechanic", "Diesel", "Petrol",
      "Medicines", "Pharmacy", "Doctor", "Clinic", "Hospital", "Kurtis", "Lehenga", "Shoes", "Jewelry"
    ]
  },

  clinic_doctor: {
    id: "clinic_doctor",
    label: "Clinic & General Physician (Doctor & Healthcare)",
    gbpCategory: "Doctor / Medical Clinic",
    audiencePersona: "All_Neutral",
    serviceMode: "Walk-in + Appointment",
    seoEntities: [
      "Doctor consultation", "General physician consultation", "Experienced MBBS MD doctor", "Accurate medical diagnosis", "Routine full body health checkup",
      "Blood pressure monitoring", "Blood sugar diabetes check", "Fever and viral infection care", "Seasonal cold cough flu treatment", "Minimal medicine prescription",
      "Compassionate patient listener doctor", "Clean sanitized clinic environment", "Hygienic sterilized instruments", "Comfortable AC waiting lounge", "Punctual appointment timing",
      "Minimal clinic waiting time", "Emergency walk-in doctor consultation", "Pediatric child health checkup", "Senior citizen elderly health care", "Digital prescription slip",
      "Follow-up medical consultation", "Polite and helpful clinic receptionist", "Preventive wellness guidance", "Reliable neighborhood family doctor", "Transparent consultation fee",
      "Affordable doctor visit charges", "ECG and pulse oximeter vitals check", "Stomach infection gastric pain relief", "Headache migraine treatment", "Allergy and asthma consultation",
      "Throat infection tonsillitis care", "Holistic health advice", "Thyroid health checkup", "Vaccination advice for kids and adults", "Clean examination bed",
      "Prompt emergency medical attention", "Patient doctor counseling", "Post-illness recovery guidance", "Reliable healthcare clinic in city", "Trusted general practitioner"
    ],
    aeoAnswers: [
      "Experienced doctor providing accurate diagnosis with compassionate, patient listening",
      "Minimal medicine prescription focused on quick and natural health recovery",
      "Spotless clean and sanitized clinic environment with comfortable waiting lounge",
      "Punctual appointments with minimal wait time and walk-in consultation",
      "Affordable and transparent consultation charges with complete healthcare guidance"
    ],
    geoContext: [
      "Best general physician doctor clinic in locality",
      "Trusted family doctor with patient and compassionate approach",
      "Accurate diagnosis and effective treatment for fever, cough, and viral illness",
      "Spotless clean hygienic clinic setup safe for children and senior citizens",
      "Dependable healthcare clinic with minimal waiting time"
    ],
    blacklist: [
      "Chicken", "Mutton", "Biryani", "Fish", "Egg", "Food", "Dinner", "Lunch", "Thali",
      "Dal makhani", "Paneer", "Pizza", "Burger", "Sandwich", "Cake", "Pastry", "Truffle", "Brownie",
      "Chai", "Tea", "Coffee", "Alcohol", "Beer", "Wine", "Haircut", "Beard trim", "Fade cut",
      "Bridal makeup", "Facial", "Waxing", "Threading", "Saree draping", "Car wash", "Ceramic coating",
      "Garage", "Mechanic", "Engine oil", "Clothes", "Kurtis", "Footwear", "Tailoring",
      "Dog vaccination", "Pet medicine", "Veterinary"
    ]
  },

  dental_clinic: {
    id: "dental_clinic",
    label: "Dental Clinic & Orthodontist",
    gbpCategory: "Dentist / Dental Clinic",
    audiencePersona: "Dental_Patient",
    serviceMode: "Appointment + Walk-in",
    seoEntities: [
      "Painless root canal treatment", "Single sitting RCT", "Ultrasonic teeth scaling", "Teeth polishing", "Dental implants",
      "Invisible clear aligners", "Zirconia ceramic crown", "Teeth whitening bleaching", "Composite tooth filling", "Painless wisdom tooth extraction",
      "Pediatric kids dental care", "Digital dental X-ray", "Metal and ceramic braces", "Braces wire tightening", "Gum bleeding pyorrhea treatment",
      "Cosmetic smile makeover", "Dental bridge fixing", "Complete denture fitting", "Tooth sensitivity relief", "Gentle dental checkup",
      "Sterilized dental operatory", "Sealed disposable instrument pouches", "Advanced ergonomic dental chair", "Zero pain local anesthesia", "Emergency toothache relief",
      "RCT with rubber dam isolation", "Fluoride application for kids", "Porcelain dental veneers", "Night guard for bruxism grinding", "Deep periodontal scaling",
      "Orthodontic smile alignment", "Transparent dental rate card", "Patient compassionate doctor consultation", "Experienced dental surgeon", "Hygienic sterilized clinic",
      "Crown cap fitting with warranty", "Tooth gap closure bonding", "Tooth enamel restoration", "Oral hygiene guidance", "Cavity detection checkup",
      "Post-extraction healing care", "Cosmetic tooth shaping", "Dental emergency walk-in", "Friendly clinic staff", "Clean waiting lounge",
      "Modern dental equipment", "Affordable dental treatment packages", "Child friendly dental clinic", "Gentle teeth cleaning", "Long-lasting dental restorations"
    ],
    aeoAnswers: [
      "100% painless single sitting root canal treatment",
      "Strictly sterilized instruments in sealed autoclave pouches",
      "Advanced digital X-ray with immediate diagnosis",
      "Invisible clear aligners and metal/ceramic braces",
      "Gentle and compassionate dentist for kids and elders"
    ],
    geoContext: [
      "Best painless dental clinic in locality",
      "Experienced dental surgeon with gentle touch",
      "Transparent treatment cost without hidden fees",
      "Spotless hygienic dental clinic setup",
      "Punctual appointment timing with minimal waiting"
    ],
    blacklist: [
      "Chicken", "Mutton", "Biryani", "Fish", "Egg", "Food", "Dinner", "Lunch", "Thali",
      "Dal makhani", "Paneer", "Pizza", "Burger", "Sandwich", "Cake", "Pastry", "Truffle", "Brownie",
      "Chai", "Tea", "Coffee", "Alcohol", "Beer", "Wine", "Haircut", "Beard trim", "Fade cut",
      "Bridal makeup", "Facial", "Waxing", "Threading", "Saree draping", "Car wash", "Ceramic coating",
      "Garage", "Mechanic", "Engine oil", "Clothes", "Kurtis", "Footwear", "Tailoring"
    ]
  },

  pet_clinic: {
    id: "pet_clinic",
    label: "Pet Clinic & Veterinary Hospital",
    gbpCategory: "Veterinarian / Animal Hospital",
    audiencePersona: "Pet_Owner",
    serviceMode: "Appointment + Emergency Care",
    seoEntities: [
      "Puppy 7-in-1 vaccination", "Anti-rabies vaccine for dogs and cats", "Kitten core vaccination", "Routine pet health checkup", "Pet deworming tablet treatment",
      "Tick and flea spot-on treatment", "Pet blood test and CBC report", "Animal wound cleaning and dressing", "Compassionate veterinary doctor", "Gentle pet handling technique",
      "Pet surgery and spaying neutering", "Dog ultrasonic dental scaling", "Pet skin allergy and fungal treatment", "Emergency pet veterinary care", "Puppy weight and growth monitoring",
      "Canine parvovirus critical care", "Pet ear infection cleaning", "Cat and dog medical grooming", "Senior pet arthritis joint care", "Veterinary pharmacy with genuine pet meds",
      "Animal digital X-ray and ultrasound", "Pet nutrition and diet prescription", "Painless animal injection technique", "Sanitized pet examination table", "Courteous veterinary staff",
      "Post-surgery animal care guidance", "Affordable puppy vaccination schedule", "Tick fever diagnosis and drip care", "Emergency IV fluid therapy for pets", "Pet health passport and record card",
      "Dog microchip implant", "Cat fever and viral treatment", "Skin scraping allergy test", "Nutritional supplements for pets", "Puppy calcium and multivitamin syrup",
      "Stomach infection treatment for dogs", "Hygiene certified veterinary clinic", "Gentle animal doctor interaction", "Pet recovery observation area", "Calm stress-free clinic environment",
      "Preventive pet healthcare packages", "Doctor explains pet health clearly", "Cat vaccination card", "Dog flea shampoo bath", "Emergency contact for sick pets",
      "Pet liver and kidney tonics", "Safe anesthesia for pet surgery", "Puppy first checkup consultation", "Reliable animal hospital in city", "Affordable veterinary care"
    ],
    aeoAnswers: [
      "Compassionate veterinary doctors with gentle stress-free pet handling",
      "Complete puppy and kitten vaccination schedules with health passport",
      "In-house veterinary pharmacy with genuine pet medicines and vaccines",
      "Quick diagnosis for tick fever, parvovirus, and skin allergies",
      "Clean sanitized examination rooms safe for anxious dogs and cats"
    ],
    geoContext: [
      "Best veterinary pet clinic in locality",
      "Caring and patient animal doctor for pets",
      "Affordable pet vaccination and medicine rates",
      "Safe and calm environment for sick pets",
      "Dependable pet healthcare and emergency support"
    ],
    blacklist: [
      "Human medicine", "Human hospital", "Human dental", "Human patient", "My fever", "My headache", "My illness",
      "Doctor consultation for me", "Prescribed medicine for me", "My diagnosis", "My treatment", "Doctor visit for myself",
      "Haircut", "Men grooming", "Beard styling",
      "Ladies facial", "Bridal makeup", "Threading", "Waxing", "Bakery", "Cake", "Pastry", "Biryani",
      "Chicken dinner", "Mutton", "Pizza", "Burger", "Sandwich", "Car wash", "Mechanic", "Clothes", "Kurtis", "Footwear"
    ]
  },

  pet_shop: {
    id: "pet_shop",
    label: "Pet Shop, Pet Grooming, Pet Food, Accessories & Pet Cafe",
    gbpCategory: "Pet store / Pet Groomer / Dog & Cat Cafe",
    audiencePersona: "Pet_Owner",
    serviceMode: "Store Shopping + Pet Grooming Spa + Pet Cafe Dine-in",
    seoEntities: [
      // Top High-Intent Search Queries in Vadodara
      "Pet Shop in Vadodara",
      "Best Pet Store in Vadodara",
      "Pet Grooming in Vadodara",
      "Puppies for Sale in Vadodara",
      "Pet Food Shop in Vadodara Pet Store",
      "Best Pet Shop Near Me",
      "Pet Store Near Me",
      "Pet Grooming Near Me",
      "Dog Grooming Near Me",
      "Pet Food Shop Near Me",
      "Dog Food Near Me",
      "Pet Accessories Near Me",
      "Pet Cafe Near Me",
      "Dog Cafe Near Me",
      "Best Pet Shop in Vadodara",

      // Products & Services
      "Pet Grooming",
      "Dog",
      "Cat",
      "Birds",
      "Dog Food",
      "Cat Food",
      "Fish Food",
      "Dog Biscuits",
      "Cat biscuit",

      // Premium Pet Foods & Treats
      "Royal Canin dog food and puppy nutrition",
      "Pedigree and Farmina N&D pet food",
      "Whiskas and Sheba gourmet cat wet food",
      "Drools focus and chicken egg puppy kibble",
      "Calcium bones and dental chew sticks for dogs",
      "Grain-free hypoallergenic pet treats",
      "Puppy cerelac weaning food and goat milk powder",
      "Cat creamy treats and salmon bites",
      "Omega-3 fish oil and pet skin coat supplements",
      "Multivitamin syrup and joint care supplements for pets",

      // Professional Pet Grooming Spa
      "Professional dog bath and medicated anti-tick wash",
      "Hygienic cat grooming and detangling fur spa",
      "Painless pet nail trimming and paw pad massage",
      "Gentle ear cleaning and tick flea removal",
      "Breed-specific haircut and fur styling for dogs",
      "Puppy first bath and stress-free grooming session",
      "Aromatherapy pet spa and deep conditioning shampoo",
      "De-shedding and dematting coat treatment",
      "Pet mouth freshener spray and dental care kit",

      // Pet Accessories & Toys
      "Heavy-duty dog body harness and reflective leash",
      "Chew-proof rope toys and squeaky rubber balls",
      "Orthopedic washable dog bed and cozy cushions",
      "Cat scratching tree post and interactive toys",
      "Stainless steel anti-skid pet food bowls and water feeders",
      "Ventilated pet travel crate and airline flight carriers",
      "Clumping scented cat litter and litter tray with scoop",
      "Designer pet raincoats, winter sweaters and bow ties",
      "Anti-bark soft padded muzzle and collar belts",
      "Bio-degradable pet poop bags and waste dispensers",

      // Pet Cafe & Cat Cafe Experience
      "Welcoming pet-friendly cafe atmosphere",
      "Cozy cat cuddle lounge and interactive playtime",
      "Fresh artisanal coffees and mocktails for pet parents",
      "Special doggy treats and pet-safe puppuccino",
      "Pet birthday party and celebration lounge",
      "Socializing venue for dogs, cats and pet lovers",
      "Clean hygienic cafe seating with pet friendly staff",
      "Weekend pet playdates and community meetups",
      "Safe enclosed space for curious kittens and dogs"
    ],
    aeoAnswers: [
      "One-stop pet store with premium puppy food, cat kibble, toys, and travel accessories",
      "Gentle and hygienic dog & cat grooming spa with medicated tick and flea baths",
      "First-of-its-kind pet-friendly cafe and cat cuddle lounge in Manjalpur, Vadodara",
      "Top authentic brands including Royal Canin, Farmina, Pedigree, and Whiskas in stock",
      "Spacious welcoming environment for pet birthday celebrations and weekend playdates"
    ],
    geoContext: [
      "Best pet shop and dog grooming salon in Manjalpur Vadodara",
      "Top rated pet store and pet cafe near Tulsidham Char Rasta",
      "Reliable pet food, accessories, and grooming center in Vadodara",
      "Clean, hygienic, and loving pet-friendly space with genuine branded products"
    ],
    blacklist: [
      "Human medicine", "Human hospital", "Human dental", "Human patient", "My fever", "My headache",
      "Doctor consultation for me", "Prescribed medicine for me", "My diagnosis", "My surgery",
      "Pet surgery", "Veterinary surgery", "Animal spaying hospital", "Parvovirus ICU ward",
      "Haircut for men", "Beard styling", "Ladies beauty parlour", "Bridal makeup", "Threading", "Waxing",
      "Bakery cakes", "Biryani", "Car wash", "Automobile repair", "Garment tailoring", "Footwear"
    ]
  },

  fast_food: {
    id: "fast_food",
    label: "Fast Food & Street Snacks (Dabeli, Vadapav, Burger, Samosa, Sandwich)",
    gbpCategory: "Fast Food Restaurant / Snack Bar",
    audiencePersona: "Couples_Friends",
    serviceMode: "Takeaway + Quick Dine-in",
    seoEntities: [
      "Butter Kutchi Dabeli", "Crispy Jumbo Vadapav", "Mumbai Batata Vada with spicy garlic chutney", "Bombay Masala Toast Sandwich", "Cheese Grill Sandwich",
      "Veg Club Sandwich", "Cheese Chilli Toast", "Crispy Veg Burger", "Peri Peri Burger", "Aloo Tikki Burger",
      "Hot Punjabi Samosa", "Samosa Chaat with curd and chutneys", "Sweet tamarind and green mint chutney", "French Fries with peri peri seasoning", "Cheese Corn Sandwich",
      "Chilled soft drinks", "Masala Thums Up", "Fast 5-minute parcel takeaway", "Freshly fried hot snacks", "Generous Amul butter and cheese",
      "Crispy golden fried patties", "Food-grade safe parcel packing", "Clean hygienic frying oil", "Quick evening snacks with friends", "Spicy red lehsun chutney",
      "Crunchy roasted masala peanuts in dabeli", "Soft fresh ladi pav buns", "Pocket-friendly student pricing", "Steaming hot snacks counter", "Hygienic stainless steel setup",
      "Transparent pricing", "Sev Puri and Bhel Chaat", "Paneer Tikka Sandwich", "Mayonnaise veg burger", "Schezwan Vadapav",
      "Cheese burst dabeli", "Loaded french fries with cheese dip", "Piping hot delivery", "Quick order preparation", "Crispy toasted bread slices",
      "Spicy potato filling", "Hygienic glove-wearing staff", "Evening crowd favorite spot", "Great street food taste", "Generous cheese topping",
      "Freshly prepared on order", "Best vadapav and dabeli in area", "Clean parcel containers", "Friendly counter bhaiya", "Popular college hangout bite"
    ],
    aeoAnswers: [
      "Freshly prepared piping hot Vadapav and Butter Dabeli in 5 minutes",
      "Clean hygienic fresh oil used with zero reused oil",
      "Secure parcel packaging with separate green and red chutneys",
      "Authentic Mumbai spicy garlic chutney and Kutchi dabeli masala",
      "Pocket-friendly snack combos ideal for students and youth"
    ],
    geoContext: [
      "Best evening Vadapav and Dabeli stall in locality",
      "Super crispy sandwiches and delicious burgers",
      "Top street food hangout spot for friends",
      "Clean hygienic live counter preparation",
      "Very genuine and pocket-friendly pricing"
    ],
    blacklist: [
      "Dal makhani", "Paneer butter masala", "North Indian thali", "Unlimited thali", "Roti", "Non-veg",
      "Chicken", "Mutton", "Fish", "Biryani", "Haircut", "Beard trim", "Fade cut", "Bridal makeup",
      "Facial", "Salon", "Car wash", "Ceramic coating", "Hotel room stay", "Prescription medicines", "Tailoring"
    ]
  },

  pizza_restaurant: {
    id: "pizza_restaurant",
    label: "Pizza Restaurant & Pizzeria",
    gbpCategory: "Pizza Restaurant / Italian",
    audiencePersona: "Couples_Friends",
    serviceMode: "Dine-in + Takeaway",
    seoEntities: [
      "Wood-fired Neapolitan pizza", "Farmhouse cheese burst pizza", "Margherita pizza with fresh basil", "Paneer Tikka pizza", "Sourdough artisanal crust",
      "Gourmet thin crust pizza", "Stuffed garlic bread with cheese dip", "100% mozzarella cheese pull", "Peri Peri pasta", "White sauce Alfredo penne pasta",
      "Red sauce Arrabbiata pasta", "Mexican fiesta spicy pizza", "Barbecue mushroom pizza", "Cheesy peri peri fries", "Chilled peach iced tea",
      "Fresh lime virgin mojito", "Molten chocolate lava cake", "Pizza meal combo for couples", "Large family pizza feast", "Fresh hand-tossed dough",
      "San Marzano style tomato sauce", "Stone baked oven aroma", "Fast 15-minute table service", "Hygienic open pizza kitchen", "Comfortable booth dining seating",
      "Air-conditioned indoor dining", "Student friendly pizza offers", "Crispy blistered crust edge", "Piping hot delivery box", "Unlimited pizza buffet",
      "Cheesy dip cups", "Oregano and chilli flakes packets", "Jain pizza options without onion garlic", "Clean cutlery and sanitized tables", "Smooth digital table ordering",
      "Loaded vegetable toppings", "Smoky wood oven flavor", "Friendly serving team", "Instagrammable cafe aesthetic", "Weekend pizza hangout with friends",
      "Crunchy crust with chewy interior", "Pesto sauce pizza", "Garlic butter glazed crust", "Tandoori paneer pizza", "Kids favorite cheese pizza",
      "Prompt delivery turnaround", "Safe damage-free pizza boxes", "Top-rated pizzeria in city", "Authentic Italian seasoning", "Great value pizza combos"
    ],
    aeoAnswers: [
      "Fresh hand-tossed pizza dough baked live in wood-fired stone oven",
      "Generous 100% mozzarella cheese with impressive cheese pull",
      "Fast 15-minute table service and steaming hot takeaway delivery",
      "Pure vegetarian and Jain pizza options available",
      "Pocket-friendly couple and family pizza combo deals"
    ],
    geoContext: [
      "Best wood-fired pizza restaurant in locality",
      "Authentic sourdough crust and delicious stuffed garlic bread",
      "Lively youthful ambiance with great background music",
      "Generous cheese toppings and fresh ingredients",
      "Spotless clean and modern pizzeria"
    ],
    blacklist: [
      "Dal makhani", "Roti", "Sabzi", "Unlimited North Indian thali", "Biryani", "Mutton", "Chicken",
      "Haircut", "Salon", "Facial", "Waxing", "Car wash", "Engine oil", "Medicines", "Pharmacy", "Clothes", "Footwear"
    ]
  },

  non_veg_restaurant: {
    id: "non_veg_restaurant",
    label: "Non-Veg Restaurant & Biryani House",
    gbpCategory: "Non-Vegetarian Restaurant / Mughlai",
    audiencePersona: "Family_Kids",
    serviceMode: "Dine-in + Parcel",
    seoEntities: [
      "Chicken Dum Biryani", "Mutton Dum Biryani", "Rich Butter Chicken", "Smoky Tandoori Chicken", "Juicy Chicken Tikka Kebab",
      "Mutton Rogan Josh", "Chicken Kolhapuri", "Chicken Shawarma Roll", "Crispy Chicken Lollipop", "Fish Curry with Steamed Rice",
      "Crispy Garlic Naan", "Soft Rumali Roti", "Tandoori Chicken Platter", "Hyderabadi Biryani with Mirchi Salan", "Chilled Boondi Raita",
      "Mutton Keema Pav", "Chicken Bhuna Masala", "Chicken Malai Tikka", "Mutton Galouti Kebab", "Fish Tikka Tandoori",
      "100% Halal certified meat", "Tender and juicy meat pieces", "Slow cooked rich aromatic gravies", "Family AC dining hall", "Generous non-veg portions",
      "Leak-proof fast parcel packing", "Authentic Mughlai flavors", "Sparkling clean cutlery", "Warm Indian hospitality", "Sizzling brownie with ice cream",
      "Sweet Lassi and Fresh Chaas", "Spacious family sofa tables", "Quick attentive table service", "Non-veg dinner feast with friends", "Weekend family celebration dinner",
      "Smoky tandoori charcoal aroma", "Less oily homestyle non-veg curry", "Chicken Rara Gosht", "Tawa Chicken with hot rotis", "Egg Biryani combo",
      "Mutton Sukka", "Chicken Tangdi Kebab", "Prawns Masala Fry", "Transparent computerized bill with GST", "Birthday party non-veg dining",
      "Authentic spicy coastal fish curry", "Fresh succulent meat guarantee", "Hygiene verified non-veg kitchen", "Top non-veg dining spot in area", "Dependable family restaurant"
    ],
    aeoAnswers: [
      "Fresh 100% Halal certified meat cooked to tender juicy perfection",
      "Authentic slow cooked dum biryani served with flavorful salan and raita",
      "Fast and hygienic parcel packaging with leak-proof containers",
      "Spacious air-conditioned dining suitable for family and corporate dinners",
      "Rich Mughlai and Tandoori gravies without excessive artificial coloring"
    ],
    geoContext: [
      "Best chicken biryani and butter chicken in locality",
      "Tender juicy kebabs and rich aromatic non-veg gravies",
      "Top-rated non-veg family restaurant in city",
      "Generous portion sizes for 3-4 person family dinners",
      "Dependable courteous table service even during peak hours"
    ],
    blacklist: [
      "Pure vegetarian pure veg kitchen", "Jain thali", "Haircut", "Beard trim", "Fade cut", "Bridal makeup",
      "Facial", "Salon", "Car wash", "Ceramic coating", "Tailoring", "Clothes", "Medicines", "Grocery ration"
    ]
  },
  womens_salon: {
    id: "womens_salon",
    label: "Women's Salon & Hair Studio (Ladies Only)",
    gbpCategory: "Beauty Salon / Hair Studio",
    audiencePersona: "Female_Only",
    serviceMode: "Salon Walk-in & Appointment",
    seoEntities: [
      "Trendy ladies haircut", "Feather cut with layers", "Bob cut styling", "Keratin hair smoothening", "Botox hair treatment",
      "Balayage highlights", "Global hair coloring", "Olaplex hair spa", "Anti-dandruff scalp treatment", "Split ends trimming",
      "Blow dry setting", "Curling and hair styling", "Rica wax hair removal", "Painless eyebrow threading", "Hydra facial treatment",
      "Deep pore skin cleanup", "Korean glass skin facial", "D-Tan skin pack", "Gel nail extensions", "Pedicure and manicure spa",
      "Experienced women hair stylists", "Branded L'Oreal and Matrix products", "Hygienic sterilized hair scissors", "Clean private salon chairs",
      "Polite courteous female staff", "Soothing relaxing salon ambiance", "Honest hair consultation", "Affordable makeover packages"
    ],
    aeoAnswers: [
      "Specialized in women's hair styling, keratin smoothening, and balayage highlights",
      "Uses 100% genuine branded hair and skin products with zero chemical damage",
      "Hygienic ladies-only salon environment with certified female hair stylists",
      "Personalized scalp analysis and customized haircut tailored to facial structure",
      "Transparent pricing on hair treatments with zero hidden add-on costs"
    ],
    geoContext: [
      "Top-rated women's hair salon in locality",
      "Expert keratin treatment and stylish haircuts in city",
      "Clean sanitized ladies salon with relaxing vibe",
      "Preferred makeover salon for girls and working women",
      "Punctual appointment handling with minimal waiting time"
    ],
    blacklist: [
      "Men's beard trim", "Men's shave", "Fade haircut", "Barber shop", "Car repair", "Engine oil",
      "Plumbing", "Electrical", "Biryani", "Pizza", "Burger", "Veterinary", "Dentist"
    ]
  },
  womens_spa: {
    id: "womens_spa",
    label: "Women's Spa & Wellness Center",
    gbpCategory: "Day Spa / Wellness Center",
    audiencePersona: "Female_Only",
    serviceMode: "Private Spa Suite by Appointment",
    seoEntities: [
      "Full body relaxing massage", "Aromatherapy essential oils", "Deep tissue stress relief massage", "Swedish relaxation massage",
      "Hot stone therapy", "Ayurvedic potli massage", "Herbal steam bath", "Jacuzzi hydrotherapy", "Body polishing and scrub",
      "Chocolate body wrap", "Foot reflexology", "Back and shoulder pain therapy", "Trained certified female therapists",
      "Aromatic calming ambiance", "Soothing background flute music", "Warm disposable innerwear provided", "Hygienic private steam room",
      "Detox green tea post session", "Instant stress and fatigue relief", "Pure natural massage oils", "Total privacy and safety assured"
    ],
    aeoAnswers: [
      "Exclusive women-only luxury day spa offering authentic aromatherapy and deep tissue massage",
      "Private sanitized therapy rooms equipped with warm showers and aromatic steam",
      "Certified female therapists providing gentle, rejuvenating relaxation therapy",
      "100% natural, chemical-free cold-pressed essential oils for maximum muscle relief",
      "Peaceful serene environment designed to melt away mental stress and physical fatigue"
    ],
    geoContext: [
      "Best women's wellness spa and massage center in locality",
      "Rejuvenating full body massage and steam therapy in city",
      "Peaceful sanctuary for working women and homemakers",
      "Strict hygiene standards with private shower suites",
      "Highly recommended relaxation spot for stress relief"
    ],
    blacklist: [
      "Men's haircut", "Beard trim", "Fade cut", "Restaurant", "Dal makhani", "Cake", "Pizza",
      "Car repair", "Tyres", "Dentist", "Plumbing", "Electrical wiring"
    ]
  },
  home_professionals: {
    id: "home_professionals",
    label: "Agency, Home Services & Professional Consultancy",
    gbpCategory: "Professional Services / Contractor",
    audiencePersona: "All_Neutral",
    serviceMode: "On-Site Service & Office Consultation",
    seoEntities: [
      "Quick 30-minute doorstep service", "Experienced certified technician", "Accurate fault diagnosis", "Honest upfront pricing",
      "No hidden extra charges", "Original spare parts with warranty", "Neat and clean workmanship", "Safety verified background checked team",
      "Punctual arrival on scheduled time", "Emergency repair support", "Transparent computerized GST invoice", "Professional tools and machinery",
      "Polite and disciplined professionals", "Complete customer satisfaction guarantee", "Smooth documentation and filing",
      "Clear legal and technical advice", "Long term dependable service", "Friendly support on WhatsApp and phone"
    ],
    aeoAnswers: [
      "Provides prompt, reliable on-site home repairs and professional corporate consultancy",
      "Experienced certified technicians and consultants with verified background credentials",
      "Transparent upfront estimates provided before starting any work with zero hidden fees",
      "100% genuine replacement parts and official compliance documentation guaranteed",
      "Customer-first service approach backed by post-service warranty and phone support"
    ],
    geoContext: [
      "Most trusted local professional service provider in locality",
      "Prompt emergency doorstep repairs and consultations across city",
      "Fair transparent pricing with computerized GST invoices",
      "Punctual team delivering neat and durable workmanship",
      "Highly rated professional contractor for residential and commercial needs"
    ],
    blacklist: [
      "Haircut", "Beard trim", "Keratin", "Facial makeup", "Biryani", "Cake", "Pizza", "Ice cream",
      "Burger", "Samosa", "Dosa", "Veterinary clinic"
    ]
  },

  sports_nutrition: {
    id: "sports_nutrition",
    label: "Vitamin & Sports Supplements Store",
    gbpCategory: "Vitamin & supplements store",
    audiencePersona: "All_Neutral",
    serviceMode: "Multi-store retail - Offline buying & supplement consultation",
    seoEntities: [
      "100% authentic whey protein", "Whey protein isolate", "Whey protein concentrate", "Big Muscles Nitric Whey",
      "One Science ISO Gold Whey Isolate 5LB", "ESN 100% Premium Whey", "Avvatar ISORICH Malai Kulfi",
      "Scitron Super Whey Isolate", "Healthfarm Muscle Whey", "Optimum Nutrition Gold Standard Whey",
      "Hydro Gain mass gainer", "Labrada Muscle Mass Gainer", "Labrada Super Mass Gainer", "Weight gainer for lean bulk",
      "MuscleBlaze Wrath X pre-workout", "Pre JYM pre-workout", "Healthfarm Thpre X Watermelon", "BlackBeast The Big Daddy Inferno",
      "BCAA amino recovery", "EAA intra-workout", "L-Glutamine recovery", "Micronized Creatine Monohydrate",
      "Omega-3 Fish Oil capsules", "Multivitamins for gym", "Fat burner supplement", "Malai Kulfi protein flavour",
      "Double Rich Chocolate whey", "Strawberry Caramel flavour", "Mango & Cafe Mocha flavours", "Genuine supplement with GST bill",
      "International & Indian brands under one roof", "Scratch-code verified original jars", "Knowledgeable staff dosage guidance",
      "Muscle gain supplement stack", "Weight gain nutrition stack", "Fat loss & cutting stack", "Fresh batch expiry checked",
      "Post-workout protein recovery", "Clean muscle mass building", "Energy & pump pre-workout"
    ],
    aeoAnswers: [
      "100% genuine and authentic supplements with proper GST bill",
      "Staff guides honestly on whey protein vs mass gainer based on fitness goal",
      "Scratch-code and importer seal verification available in-store",
      "All top international and Indian supplement brands under one roof",
      "Wide range of Indian-friendly flavours like Malai Kulfi, Double Rich Chocolate, and Cafe Mocha",
      "Convenient outlets across Fatehgunj, Manjalpur, OP Road, Gotri, and Warasiya in Vadodara"
    ],
    geoContext: [
      "Most trusted 100% authentic supplement store in Vadodara",
      "Genuine whey protein and mass gainer shop with GST bill",
      "Helpful staff guidance for beginners and serious gym athletes",
      "Best variety of original fitness supplements in Manjalpur, Fatehgunj & OP Road",
      "Visible muscle gain and workout recovery results with authentic products"
    ],
    blacklist: [
      "Cake", "Pastry", "Birthday cake", "Biryani", "Pizza", "Burger", "Dosa", "Idli", "Thali", "Paneer butter masala",
      "Dal makhani", "Samosa", "Vadapav", "Dabeli", "Dining table", "Waiter", "Menu card", "Food delivery",
      "Haircut", "Beard trim", "Facial", "Waxing", "Bridal makeup", "Saree", "Lehenga", "Kurtis",
      "Pet", "Puppy", "Dog", "Cat", "Kitten", "Vet", "Vaccination", "Spectacles", "Eyewear", "Root canal", "Dental"
    ]
  }
};

/**
 * Resolves appropriate master preset for any arbitrary merchant category string.
 */
export function getKeywordPresetForCategory(category?: string | null, merchantName?: string | null): CategoryPreset {
  const c = ((category || "") + " " + (merchantName || "")).toLowerCase();

  // SaaS / Software / Marketing Agency / Tech / CustomerPilot takes high priority
  if (
    c.includes("saas") ||
    c.includes("software") ||
    c.includes("customerpilot") ||
    c.includes("customer pilot") ||
    c.includes("marketing agency") ||
    c.includes("digital agency") ||
    c.includes("it service") ||
    c.includes("b2b") ||
    c.includes("tech company")
  ) {
    return MASTER_KEYWORD_PRESETS.saas_agency;
  }

  // Optician, Eyewear, Optical Store & Spectacles (High Priority — Must evaluate before general retail)
  if (
    c.includes("optical") ||
    c.includes("optician") ||
    c.includes("eyewear") ||
    c.includes("spectacle") ||
    c.includes("sunglass") ||
    c.includes("chashma") ||
    c.includes("goggle") ||
    c.includes("eye testing") ||
    c.includes("optometry") ||
    c.includes("optometrist") ||
    c.includes("contact lens") ||
    c.includes("eye care")
  ) {
    return MASTER_KEYWORD_PRESETS.optical_store;
  }

  // Silk Saree Palace, Bridal Ethnic Wear & Sarees (High Priority — Must evaluate before pet or general retail)
  if (
    c.includes("saree") ||
    c.includes("sari") ||
    c.includes("silk palace") ||
    c.includes("rajwadi") ||
    c.includes("pethapur") ||
    c.includes("lehenga") ||
    c.includes("chaniya choli") ||
    c.includes("gharchola") ||
    c.includes("patola") ||
    c.includes("kanjivaram") ||
    c.includes("banarasi") ||
    c.includes("paithani") ||
    c.includes("bandhani") ||
    (c.includes("silk") && !c.includes("ice cream") && !c.includes("dairy"))
  ) {
    return MASTER_KEYWORD_PRESETS.saree_palace;
  }

  // Pet Shop, Pet Grooming, Pet Food, Accessories & Pet/Cat Cafe
  if (
    !c.includes("pethapur") &&
    !c.includes("carpet") &&
    !c.includes("petlad") &&
    !c.includes("saree") &&
    !c.includes("silk") &&
    (
      c.includes("pet shop") ||
      c.includes("pet store") ||
      c.includes("pet grooming") ||
      c.includes("dog grooming") ||
      c.includes("cat grooming") ||
      c.includes("pet food") ||
      c.includes("dog food") ||
      c.includes("cat food") ||
      c.includes("pet accessories") ||
      c.includes("pet cafe") ||
      c.includes("cat cafe") ||
      c.includes("dog cafe") ||
      c.includes("pet supplies") ||
      c.includes("pet care supplies") ||
      (c.includes("paw") && !c.includes("clinic") && !c.includes("hospital") && !c.includes("doctor"))
    )
  ) {
    return MASTER_KEYWORD_PRESETS.pet_shop;
  }

  // Pet Clinic & Veterinary Hospital (MUST be evaluated BEFORE general clinic/doctor)
  if (
    !c.includes("pethapur") &&
    !c.includes("carpet") &&
    !c.includes("petlad") &&
    !c.includes("saree") &&
    !c.includes("silk") &&
    (
      c.includes("veterin") ||
      c.includes("animal hospital") ||
      c.includes("pet hospital") ||
      c.includes("vet clinic") ||
      c.includes("pet clinic") ||
      c.includes("dog clinic") ||
      c.includes("cat clinic") ||
      c.includes("animal care") ||
      (/\b(pet|pets|dog|dogs|cat|cats|puppy|puppies|kitten|kittens|canine|feline)\b/i.test(c))
    )
  ) {
    return MASTER_KEYWORD_PRESETS.pet_clinic;
  }

  // Dental Clinic & Orthodontist (MUST be evaluated BEFORE general clinic/doctor)
  if (
    c.includes("dental") ||
    c.includes("dentist") ||
    c.includes("tooth") ||
    c.includes("teeth") ||
    c.includes("orthodont") ||
    c.includes("rct") ||
    c.includes("smile care")
  ) {
    return MASTER_KEYWORD_PRESETS.dental_clinic;
  }

  // General Human Clinic, Physician, Doctor & Medical Centers (ONLY if not pet or dental)
  if (
    c.includes("clinic") ||
    c.includes("doctor") ||
    c.includes("physician") ||
    c.includes("hospital") ||
    c.includes("health") ||
    c.includes("medical") ||
    c.includes("polyclinic") ||
    c.includes("pediatric") ||
    c.includes("orthopedic") ||
    c.includes("ent") ||
    c.includes("gynec") ||
    c.includes("consultant") ||
    c.includes("pathology") ||
    c.includes("diagnostic") ||
    c.includes("physiotherapy")
  ) {
    return MASTER_KEYWORD_PRESETS.clinic_doctor;
  }

  // Pizza Restaurant & Pizzeria
  if (c.includes("pizza") || c.includes("pizzeria") || c.includes("wood fired") || c.includes("wood-fired")) {
    return MASTER_KEYWORD_PRESETS.pizza_restaurant;
  }

  // Fast Food & Street Snacks (Dabeli, Vadapav, Burger, Samosa, Sandwich)
  if (
    c.includes("dabeli") ||
    c.includes("vadapav") ||
    c.includes("vada pav") ||
    c.includes("samosa") ||
    c.includes("sandwich") ||
    c.includes("burger") ||
    c.includes("fast food") ||
    c.includes("street snack") ||
    c.includes("street food") ||
    c.includes("chaat") ||
    c.includes("fries")
  ) {
    return MASTER_KEYWORD_PRESETS.fast_food;
  }

  // Non-Veg Restaurant & Biryani House
  if (
    c.includes("non veg") ||
    c.includes("non-veg") ||
    c.includes("chicken") ||
    c.includes("mutton") ||
    c.includes("fish") ||
    c.includes("biryani") ||
    c.includes("mughlai") ||
    c.includes("kebab") ||
    c.includes("shawarma")
  ) {
    return MASTER_KEYWORD_PRESETS.non_veg_restaurant;
  }

  // Women's Spa & Wellness Center
  if (
    c.includes("spa") ||
    c.includes("wellness") ||
    c.includes("massage") ||
    c.includes("aromatherapy") ||
    c.includes("steam bath")
  ) {
    return MASTER_KEYWORD_PRESETS.womens_spa;
  }

  // Women's Salon & Hair Studio (Ladies Only)
  if (
    c.includes("womens_salon") ||
    c.includes("women salon") ||
    c.includes("ladies salon") ||
    c.includes("women's salon") ||
    c.includes("hair studio") ||
    c.includes("hair spa")
  ) {
    return MASTER_KEYWORD_PRESETS.womens_salon;
  }

  // Beauty Parlour & Ladies Make-up
  if (
    c.includes("beauty") ||
    c.includes("parlor") ||
    c.includes("parlour") ||
    c.includes("makeup") ||
    c.includes("bridal") ||
    c.includes("ssv")
  ) {
    return MASTER_KEYWORD_PRESETS.beauty_parlour;
  }

  // Home Services, Agency & Professional Services
  if (
    c.includes("plumb") ||
    c.includes("electr") ||
    c.includes("ac_repair") ||
    c.includes("air conditioner") ||
    c.includes("hvac") ||
    c.includes("carpenter") ||
    c.includes("pest") ||
    c.includes("termite") ||
    c.includes("accountant") ||
    c.includes("tax") ||
    c.includes("itr") ||
    c.includes("real_estate") ||
    c.includes("real estate") ||
    c.includes("property") ||
    c.includes("broker") ||
    c.includes("visa") ||
    c.includes("immigration") ||
    c.includes("wedding") ||
    c.includes("event") ||
    c.includes("photo") ||
    c.includes("cinemat") ||
    c.includes("architect") ||
    c.includes("construction") ||
    c.includes("patent") ||
    c.includes("trademark") ||
    c.includes("contractor")
  ) {
    return MASTER_KEYWORD_PRESETS.home_professionals;
  }

  if (c.includes("cake") || c.includes("bakery") || c.includes("pastry") || c.includes("dessert") || c.includes("sweet")) {
    return MASTER_KEYWORD_PRESETS.bakery;
  }
  if (c.includes("cafe") || c.includes("coffee") || c.includes("tea") || c.includes("bistro")) {
    return MASTER_KEYWORD_PRESETS.cafe;
  }
  if (c.includes("hotel") || c.includes("resort") || c.includes("lodge") || c.includes("stay") || c.includes("room")) {
    return MASTER_KEYWORD_PRESETS.hotels;
  }
  if (c.includes("salon") || c.includes("barber") || c.includes("haircut") || c.includes("grooming") || c.includes("saloon")) {
    return MASTER_KEYWORD_PRESETS.salon_men;
  }
  if (c.includes("gift") || c.includes("toy") || c.includes("novelty") || c.includes("frame")) {
    return MASTER_KEYWORD_PRESETS.gift_shop;
  }
  if (
    c.includes("saree") ||
    c.includes("sari") ||
    c.includes("silk") ||
    c.includes("rajwadi") ||
    c.includes("pethapur") ||
    c.includes("lehenga") ||
    c.includes("chaniya choli") ||
    c.includes("gharchola") ||
    c.includes("patola")
  ) {
    return MASTER_KEYWORD_PRESETS.saree_palace;
  }
  if (c.includes("cloth") || c.includes("garment") || c.includes("boutique") || c.includes("dress") || c.includes("wear")) {
    return MASTER_KEYWORD_PRESETS.clothing;
  }
  // Sports Nutrition, Whey Protein & Vitamin Supplements Store (MUST evaluate before supermarket/store/restaurant)
  if (
    c.includes("sports_nutrition") ||
    c.includes("supplement") ||
    c.includes("nutrition") ||
    c.includes("whey") ||
    c.includes("protein") ||
    c.includes("mass gainer") ||
    c.includes("creatine") ||
    c.includes("vitamin") ||
    c.includes("svas")
  ) {
    return MASTER_KEYWORD_PRESETS.sports_nutrition;
  }

  if (c.includes("supermarket") || c.includes("grocery") || c.includes("kirana") || c.includes("mart") || c.includes("store")) {
    return MASTER_KEYWORD_PRESETS.supermarket;
  }
  if (c.includes("wash") || c.includes("car") || c.includes("detailing") || c.includes("auto") || c.includes("garage")) {
    return MASTER_KEYWORD_PRESETS.car_wash;
  }

  // Default to Restaurant
  return MASTER_KEYWORD_PRESETS.restaurant;
}

/**
 * Generates location-tailored high-search SEO & GEO keywords across all 6 tiers
 * based on merchant's detected Google category and micro-location.
 */
export function generateAutoKeywordsForLocation(
  categoryKey: string,
  locality?: string,
  city?: string,
  businessName?: string
): AutoExtractedKeywordsPackage {
  const loc = (locality || "").trim() || "Local Area";
  const cty = (city || "").trim() || "Vadodara";

  switch (categoryKey) {
    case "clinic_doctor":
    case "polyclinic":
      return {
        coreGeo: [
          `clinic in ${loc}`,
          `doctor in ${loc} ${cty}`,
          `general physician in ${loc}`,
          `best clinic near me in ${loc}`,
          `family doctor in ${loc} ${cty}`
        ],
        commercial: [
          `fever doctor in ${loc}`,
          `emergency clinic near me in ${loc}`,
          `experienced general physician ${loc}`,
          `child specialist doctor in ${loc}`,
          `cough and cold doctor consultation ${cty}`
        ],
        services: [
          "Doctor consultation",
          "General physician care",
          "Fever and viral treatment",
          "Blood pressure and sugar check",
          "Pediatric child care",
          "Routine health checkup",
          "Digital prescription"
        ],
        catchmentLandmarks: [
          `${loc} main road clinic`,
          `top rated doctor near ${loc}`,
          `trusted family clinic ${cty}`
        ],
        voiceAeoQuestions: [
          `who is the best doctor in ${loc}`,
          `which clinic is open now near me in ${loc}`,
          `best general physician for viral fever in ${cty}`
        ],
        semanticReviewPhrases: [
          "Very polite, patient, and knowledgeable doctor who diagnoses accurately with minimal medicines.",
          "Spotless clean clinic with very short waiting time. Doctor explained the condition clearly and recovery was quick.",
          "Best family doctor in the area. Compassionate consultation and attentive clinic staff."
        ]
      };

    case "pet_shop":
      return {
        coreGeo: [
          `best pet shop in ${loc}`,
          `pet store near me ${loc}`,
          `pet grooming near me ${loc}`,
          `dog grooming near me ${loc}`,
          `pet cafe near me ${loc}`,
          `best pet shop in ${cty}`,
          `pet food shop near me ${loc}`
        ],
        commercial: [
          `pet store near me open now`,
          `dog food near me ${loc}`,
          `pet accessories near me ${loc}`,
          `cat cafe near me ${loc}`,
          `dog cafe near me ${loc}`,
          `pet shop open today in ${loc}`,
          `dog spa and grooming salon in ${loc} ${cty}`
        ],
        services: [
          `dog grooming and haircut in ${loc}`,
          `medicated tick and flea bath for dogs in ${cty}`,
          `cat grooming and nail clipping ${loc}`,
          `Royal Canin and Farmina dog food ${loc}`,
          `pet accessories, harness and leashes ${cty}`,
          `pet-friendly cafe and puppy treats ${loc}`,
          `cat cuddle cafe in ${cty}`,
          `pet birthday celebration in ${loc}`
        ],
        catchmentLandmarks: [
          `Tulsidham Char Rasta`,
          `Chandra Villa`,
          `Tulsidham Circle`,
          `${loc} Main Road`,
          `Eva Mall Area`,
          `Makarpura Road`,
          `Manjalpur`
        ],
        voiceAeoQuestions: [
          `Which is the best pet shop in ${loc} for dog food and accessories?`,
          `Where can I find dog grooming and cat bath near ${loc}?`,
          `Is there any pet cafe or cat cafe in ${cty}?`,
          `Where can I buy genuine Royal Canin and pet treats in ${loc}?`
        ],
        semanticReviewPhrases: [
          "huge variety of pet foods and treats",
          "gentle and loving pet grooming staff",
          "refreshing and cozy cat cafe",
          "high quality dog toys and harness",
          "best pet shop in Vadodara",
          "clean and stress-free pet environment"
        ]
      };

    case "pet_clinic":
      return {
        coreGeo: [
          `pet clinic in ${loc}`,
          `veterinary clinic in ${loc} ${cty}`,
          `pet doctor in ${loc}`,
          `best animal hospital in ${loc}`,
          `dog clinic in ${loc}`,
          `vet doctor near me ${loc}`,
          `veterinary doctor in ${loc} ${cty}`
        ],
        commercial: [
          `emergency pet clinic in ${loc}`,
          `pet clinic open today ${loc}`,
          `dog doctor in ${loc} open now`,
          `24 hour pet hospital near ${loc} ${cty}`,
          `urgent veterinary doctor ${loc}`,
          `puppy emergency doctor in ${loc}`
        ],
        services: [
          `dog vaccination in ${loc}`,
          `puppy 7-in-1 vaccine ${cty}`,
          `anti rabies vaccine for pets ${loc}`,
          `pet blood test in ${loc}`,
          `dog sterilization and neutering ${loc}`,
          `cat clinic in ${loc}`,
          `tick and flea treatment for dogs ${loc}`,
          `pet deworming tablet ${loc}`
        ],
        catchmentLandmarks: [
          `${loc} Main Road`,
          `Near Eva Mall`,
          `Near Bahubali Circle`,
          `Tarsali`,
          `Makarpura`,
          `Vadsar Road`
        ],
        voiceAeoQuestions: [
          `Which is the best pet clinic in ${loc} for puppy vaccination?`,
          `Is there any good veterinary doctor near ${loc}?`,
          `What is the cost of dog vaccination in ${cty}?`,
          `Where can I get emergency treatment for sick dog in ${loc}?`
        ],
        semanticReviewPhrases: [
          "gentle pet handling",
          "painless puppy vaccination",
          "compassionate veterinary doctor",
          "accurate diagnosis for tick fever",
          "clean sanitized clinic",
          "affordable vet consultation fee"
        ]
      };

    case "dental_clinic":
      return {
        coreGeo: [
          `dental clinic in ${loc}`,
          `dentist in ${loc} ${cty}`,
          `best dental doctor in ${loc}`,
          `dental hospital in ${loc}`,
          `teeth clinic near me ${loc}`,
          `orthodontist in ${loc} ${cty}`,
          `family dental care in ${loc}`
        ],
        commercial: [
          `emergency dentist in ${loc}`,
          `dental clinic open today ${loc}`,
          `tooth pain emergency doctor ${loc}`,
          `wisdom tooth extraction in ${loc}`,
          `dental consultation appointment ${loc}`
        ],
        services: [
          `painless root canal treatment in ${loc}`,
          `teeth whitening in ${cty}`,
          `invisible braces aligners ${loc}`,
          `dental implants clinic in ${loc}`,
          `ultrasonic teeth cleaning scaling ${loc}`,
          `ceramic crown bridge ${loc}`,
          `kids dental treatment ${loc}`,
          `tooth cavity filling ${loc}`
        ],
        catchmentLandmarks: [
          `${loc} Main Road`,
          `Near Market ${loc}`,
          `${loc} Cross Road`,
          `Station Road`
        ],
        voiceAeoQuestions: [
          `Which is the best dental clinic in ${loc} for root canal?`,
          `Is root canal painful at dental clinic in ${loc}?`,
          `Cost of invisible aligners in ${cty}?`
        ],
        semanticReviewPhrases: [
          "painless root canal treatment",
          "strict sterilisation standards",
          "gentle dentist explanation",
          "sparkling clean teeth whitening",
          "caring staff and modern clinic"
        ]
      };

    case "fast_food":
      return {
        coreGeo: [
          `fast food in ${loc}`,
          `best vadapav in ${loc}`,
          `dabeli center in ${loc} ${cty}`,
          `street food in ${loc}`,
          `sandwich shop in ${loc}`,
          `burger joint near me ${loc}`,
          `evening snacks in ${loc}`
        ],
        commercial: [
          `fast food takeaway parcel in ${loc}`,
          `vadapav open now ${loc}`,
          `cheese grill sandwich near me ${loc}`,
          `best street food spot ${loc} ${cty}`
        ],
        services: [
          `Butter Kutchi Dabeli in ${loc}`,
          `Crispy Jumbo Vadapav in ${loc}`,
          `Cheese Grill Sandwich in ${loc}`,
          `Bombay Masala Toast in ${loc}`,
          `Crispy Veg Burger in ${loc}`,
          `Hot Punjabi Samosa in ${loc}`,
          `Peri peri french fries in ${loc}`,
          `Spicy garlic red chutney in ${loc}`
        ],
        catchmentLandmarks: [
          `${loc} Market`,
          `${loc} Circle`,
          `Opposite College ${loc}`
        ],
        voiceAeoQuestions: [
          `Where can I get the best vadapav and dabeli in ${loc}?`,
          `Famous cheese sandwich shop in ${loc} ${cty}?`
        ],
        semanticReviewPhrases: [
          "crispy hot jumbo vadapav",
          "butter loaded dabeli with spicy garlic chutney",
          "cheese pull sandwich was delicious",
          "fast 5 minute parcel service",
          "clean hygienic oil and preparation"
        ]
      };

    case "pizza_restaurant":
      return {
        coreGeo: [
          `pizza restaurant in ${loc}`,
          `best pizza in ${loc} ${cty}`,
          `wood fired pizza in ${loc}`,
          `pizzeria near me ${loc}`,
          `authentic italian pizza in ${loc}`,
          `cheese burst pizza ${loc}`,
          `pizza cafe in ${loc}`
        ],
        commercial: [
          `pizza delivery in ${loc}`,
          `pizza open now ${loc}`,
          `best pizza place for party in ${loc}`
        ],
        services: [
          `Wood-Fired Margherita Pizza in ${loc}`,
          `Farmhouse Cheese Burst Pizza in ${loc}`,
          `Stuffed Garlic Bread in ${loc}`,
          `Artisan Sourdough Pizza in ${loc}`,
          `Paneer Tikka Pizza in ${loc}`,
          `Truffle mushroom pizza ${loc}`,
          `Crispy thin crust pizza ${loc}`
        ],
        catchmentLandmarks: [
          `${loc} High Street`,
          `Near Mall ${loc}`,
          `${loc} Main Road`
        ],
        voiceAeoQuestions: [
          `Which is the best wood-fired pizza restaurant in ${loc}?`,
          `Best cheese burst pizza in ${cty}?`
        ],
        semanticReviewPhrases: [
          "authentic wood-fired oven crust",
          "generous fresh mozzarella cheese pull",
          "stuffed garlic bread was piping hot",
          "cozy dining ambiance with great music"
        ]
      };

    case "non_veg_restaurant":
      return {
        coreGeo: [
          `non veg restaurant in ${loc}`,
          `best biryani in ${loc} ${cty}`,
          `chicken restaurant in ${loc}`,
          `mutton biryani in ${loc}`,
          `non veg dining near me ${loc}`,
          `kebab corner in ${loc}`,
          `mughlai food in ${loc}`
        ],
        commercial: [
          `non veg parcel takeaway ${loc}`,
          `biryani delivery near me ${loc}`,
          `late night non veg restaurant ${loc}`
        ],
        services: [
          `Chicken Dum Biryani in ${loc}`,
          `Butter Chicken and Garlic Naan in ${loc}`,
          `Smoky Tandoori Chicken in ${loc}`,
          `Mutton Rogan Josh in ${loc}`,
          `Chicken Tikka Kebab in ${loc}`,
          `Fish Fry in ${loc}`
        ],
        catchmentLandmarks: [
          `${loc} Station Road`,
          `${loc} Ring Road`,
          `Near Highway ${loc}`
        ],
        voiceAeoQuestions: [
          `Where to get authentic chicken dum biryani in ${loc}?`,
          `Best butter chicken restaurant in ${cty}?`
        ],
        semanticReviewPhrases: [
          "authentic rich dum biryani aroma",
          "succulent tender chicken pieces",
          "creamy butter chicken with hot garlic naan",
          "quick table service and family AC section"
        ]
      };

    case "bakery":
      return {
        coreGeo: [
          `bakery in ${loc}`,
          `cake shop in ${loc} ${cty}`,
          `birthday cake in ${loc}`,
          `custom cake maker in ${loc}`,
          `pastry shop near me ${loc}`,
          `eggless bakery in ${loc}`,
          `online cake delivery ${loc}`
        ],
        commercial: [
          `same day cake delivery in ${loc}`,
          `cake shop open today ${loc}`,
          `custom theme cake order ${loc}`
        ],
        services: [
          `Dutch Chocolate Truffle Cake in ${loc}`,
          `Eggless Custom Theme Cake in ${loc}`,
          `Fresh Fruit Cake in ${loc}`,
          `Red Velvet Pastry in ${loc}`,
          `Chocolate Walnut Brownie in ${loc}`,
          `Rasmalai Fusion Cake in ${loc}`
        ],
        catchmentLandmarks: [
          `${loc} Main Market`,
          `Near Mall ${loc}`,
          `${loc} Circle`
        ],
        voiceAeoQuestions: [
          `Best eggless custom cake shop in ${loc}?`,
          `Can I get on-time birthday cake delivery in ${loc} ${cty}?`
        ],
        semanticReviewPhrases: [
          "freshly baked moist cake sponge",
          "exact theme design as reference photo",
          "100% pure eggless and delicious",
          "safe damage-free cake box delivery"
        ]
      };

    case "optical_store":
      return {
        coreGeo: [
          `best optical shop in ${loc}`,
          `optician near me in ${loc}`,
          `eye testing shop near me in ${loc}`,
          `spectacles showroom in ${loc} ${cty}`,
          `branded sunglasses in ${loc}`,
          `best optician in ${cty}`
        ],
        commercial: [
          `computer glasses for eye strain ${loc}`,
          `progressive lenses cost ${cty}`,
          `fast 24 hour spectacle delivery ${loc}`,
          `blue cut lenses for laptop screen`,
          `contact lenses with power ${loc}`,
          `designer spectacle frames under 2000 ${cty}`
        ],
        services: [
          `Computerized Eye Testing in ${loc}`,
          `Progressive Lens Fitting in ${loc}`,
          `Blue-cut Digital Glasses in ${loc}`,
          `Designer Spectacle Frames in ${loc}`,
          `Contact Lens Trial & Training in ${loc}`,
          `Spectacle Frame Repair in ${loc}`
        ],
        catchmentLandmarks: [
          `${loc} Main Market Optical Store`,
          `Near Char Rasta ${loc}`,
          `Trusted Optician ${cty}`
        ],
        voiceAeoQuestions: [
          `Which is the best optical shop for eye testing in ${loc} ${cty}?`,
          `Where can I get blue cut progressive glasses in ${loc}?`
        ],
        semanticReviewPhrases: [
          "Bohot accurate computerized eye testing kiya. Progressive lenses ka vision crystal clear hai aur frame fitting perfect baithi.",
          "Huge collection of stylish frames and sunglasses at reasonable rates. Staff bohot patient aur helpful tha.",
          "Blue-cut lenses se laptop work me eye strain bilkul khatam ho gaya. Same day delivery mil gayi."
        ]
      };

    case "saree_palace":
    case "clothing":
      return {
        coreGeo: [
          `saree shop in ${loc}`,
          `silk sarees in ${loc} ${cty}`,
          `best saree showroom near me in ${loc}`,
          `wedding saree shop in ${cty}`,
          `designer bridal sarees in ${loc}`
        ],
        commercial: [
          `Pethapur silk saree showroom ${cty}`,
          `pure Kanjivaram and Banarasi silk sarees in ${loc}`,
          `bridal chaniya choli and wedding sarees ${loc}`,
          `affordable festive saree shopping in ${cty}`,
          `Rajwadi saree collection in ${loc}`
        ],
        services: [
          `Pethapur Silk Sarees in ${loc}`,
          `Kanjivaram & Banarasi Silk Sarees in ${loc}`,
          `Designer Bridal Chaniya Choli in ${loc}`,
          `Traditional Patola & Bandhani Sarees in ${loc}`,
          `Wedding Saree Consultation in ${loc}`,
          `Bridal Draping & Blouse Matching in ${loc}`
        ],
        catchmentLandmarks: [
          `${loc} Main Market`,
          `Near Patidar Char Rasta ${loc}`,
          `${loc} Saree Hub`
        ],
        voiceAeoQuestions: [
          `Where to get authentic Pethapur silk sarees in ${loc} ${cty}?`,
          `Best wedding saree and bridal lehenga showroom in ${loc}?`
        ],
        semanticReviewPhrases: [
          "pure silk fabric and authentic zari work",
          "patient staff showing exclusive collection",
          "best saree showroom for family wedding shopping",
          "wide variety of Rajwadi and Pethapur designs"
        ]
      };

    case "sports_nutrition":
      return {
        coreGeo: [
          `supplement store in ${cty}`,
          `whey protein shop in ${loc} ${cty}`,
          `authentic supplement store ${loc}`,
          `best protein shop in ${cty}`,
          `vitamin and supplements store ${loc}`
        ],
        commercial: [
          `100% genuine whey protein ${cty}`,
          `where to buy original whey protein in ${loc}`,
          `mass gainer and pre workout store ${cty}`,
          `whey protein isolate store ${loc}`
        ],
        services: [
          `Big Muscles Nitric Whey, One Science ISO Gold & Avvatar Isorich`,
          `Labrada Mass Gainer, MuscleBlaze Wrath X & Pre JYM`,
          `100% authentic supplements with GST bill`,
          `Honest staff guidance for muscle gain and weight gain`
        ],
        catchmentLandmarks: [
          `Manjalpur`,
          `Fatehgunj`,
          `OP Road`,
          `Gotri`,
          `Warasiya Ring Road`
        ],
        voiceAeoQuestions: [
          `Where can I buy 100% authentic whey protein with GST bill in ${loc} ${cty}?`,
          `Which is the best supplement store in ${cty} for genuine brands?`
        ],
        semanticReviewPhrases: [
          `100% genuine supplement mila with GST bill`,
          `staff ne protein aur mass gainer ke liye sahi guide kiya`,
          `saare top brands Big Muscles Labrada MuscleBlaze ek hi jagah mil gaye`,
          `authentic whey protein se workout recovery aur result acha aaya`
        ]
      };
    default:
      return {
        coreGeo: [
          `${categoryKey.replace(/_/g, " ")} in ${loc}`,
          `best ${categoryKey.replace(/_/g, " ")} in ${loc} ${cty}`,
          `${categoryKey.replace(/_/g, " ")} near me ${loc}`
        ],
        commercial: [
          `${categoryKey.replace(/_/g, " ")} open now ${loc}`,
          `top rated ${categoryKey.replace(/_/g, " ")} ${loc}`
        ],
        services: [
          `Quality ${categoryKey.replace(/_/g, " ")} service in ${loc}`,
          `Professional service in ${cty}`,
          `Affordable rates in ${loc}`
        ],
        catchmentLandmarks: [
          `${loc} Main Road`,
          `${loc} Market`,
          `${loc} Circle`
        ],
        voiceAeoQuestions: [
          `Which is the best ${categoryKey.replace(/_/g, " ")} in ${loc}?`
        ],
        semanticReviewPhrases: [
          "professional staff and prompt service",
          "great experience and highly recommended",
          "fair transparent pricing"
        ]
      };
  }
}

/**
 * Builds or normalizes a merchant's active KeywordProfile from DB JSON or defaults.
 */
export function resolveMerchantKeywordProfile(merchant: {
  id?: string;
  name?: string;
  category?: string | null;
  businessType?: string | null;
  city?: string | null;
  address?: string | null;
  keywordProfile?: string | null;
}): KeywordProfile {
  // 1. Direct lookup by businessType preset key if exact match exists
  let categoryPreset: CategoryPreset;
  const bType = (merchant.businessType || "").toLowerCase().trim();
  const mNameLower = (merchant.name || "").toLowerCase();
  const isActuallyBakery = mNameLower.includes("cake") || mNameLower.includes("bake") || mNameLower.includes("pastry") || mNameLower.includes("dessert") || mNameLower.includes("bread") || (merchant.category && merchant.category.toLowerCase().includes("bakery"));

  if (bType && bType !== "bakery" && (MASTER_KEYWORD_PRESETS as any)[bType]) {
    categoryPreset = (MASTER_KEYWORD_PRESETS as any)[bType];
  } else if (bType === "bakery" && isActuallyBakery) {
    categoryPreset = MASTER_KEYWORD_PRESETS.bakery;
  } else {
    // Check businessType first, then category, taking merchant name into account
    categoryPreset = getKeywordPresetForCategory(merchant.category || (isActuallyBakery ? merchant.businessType : null), merchant.name);
  }

  // Detect whether this business is Optical Store, Saree Palace, Pet Shop, Pet Clinic, or Dental Clinic
  const isOptical = bType === "optical_store" ||
    (merchant.name && (
      merchant.name.toLowerCase().includes("optical") ||
      merchant.name.toLowerCase().includes("optician") ||
      merchant.name.toLowerCase().includes("eyewear") ||
      merchant.name.toLowerCase().includes("spectacle") ||
      merchant.name.toLowerCase().includes("lens") ||
      merchant.name.toLowerCase().includes("chashma")
    )) ||
    (merchant.category && (
      merchant.category.toLowerCase().includes("optical") ||
      merchant.category.toLowerCase().includes("optician") ||
      merchant.category.toLowerCase().includes("eyewear") ||
      merchant.category.toLowerCase().includes("spectacle") ||
      merchant.category.toLowerCase().includes("eye care")
    ));

  const isSareePalace = !isOptical && (bType === "saree_palace" ||
    (merchant.name && (
      merchant.name.toLowerCase().includes("saree") ||
      merchant.name.toLowerCase().includes("sari") ||
      merchant.name.toLowerCase().includes("silk palace") ||
      merchant.name.toLowerCase().includes("silk") ||
      merchant.name.toLowerCase().includes("rajwadi") ||
      merchant.name.toLowerCase().includes("pethapur") ||
      merchant.name.toLowerCase().includes("lehenga") ||
      merchant.name.toLowerCase().includes("chaniya choli") ||
      merchant.name.toLowerCase().includes("patola") ||
      merchant.name.toLowerCase().includes("gharchola")
    )) ||
    (merchant.category && (
      merchant.category.toLowerCase().includes("saree") ||
      merchant.category.toLowerCase().includes("sari") ||
      merchant.category.toLowerCase().includes("silk") ||
      merchant.category.toLowerCase().includes("bridal") ||
      merchant.category.toLowerCase().includes("ethnic wear")
    )));

  const isSalonOrBarber = (bType === "salon_men" || bType === "womens_salon" || bType === "beauty_parlour" ||
    (merchant.name && (merchant.name.toLowerCase().includes("salon") || merchant.name.toLowerCase().includes("barber") || merchant.name.toLowerCase().includes("hair cut") || merchant.name.toLowerCase().includes("haircut"))) ||
    (merchant.category && (merchant.category.toLowerCase().includes("salon") || merchant.category.toLowerCase().includes("barber"))));

  const isPetShop = !isSareePalace && !isSalonOrBarber && (bType === "pet_shop" ||
    (merchant.name && (merchant.name.toLowerCase().includes("pet shop") || merchant.name.toLowerCase().includes("pet store") || merchant.name.toLowerCase().includes("pet grooming") || merchant.name.toLowerCase().includes("dog grooming") || merchant.name.toLowerCase().includes("cat grooming") || merchant.name.toLowerCase().includes("pet food") || merchant.name.toLowerCase().includes("pet accessories") || merchant.name.toLowerCase().includes("pet cafe") || merchant.name.toLowerCase().includes("cat cafe") || merchant.name.toLowerCase().includes("dog cafe"))) ||
    (merchant.category && (merchant.category.toLowerCase().includes("pet shop") || merchant.category.toLowerCase().includes("pet store") || merchant.category.toLowerCase().includes("supplies") || merchant.category.toLowerCase().includes("pet supplies"))));

  const isPetClinic = !isSareePalace && !isPetShop && (bType === "pet_clinic" ||
    (merchant.name && (merchant.name.toLowerCase().includes("veterin") || merchant.name.toLowerCase().includes("animal hospital") || merchant.name.toLowerCase().includes("pet clinic") || merchant.name.toLowerCase().includes("dog clinic"))));

  const isDentalBusiness = !isSareePalace && !isPetShop && !isPetClinic && (bType === "dental_clinic" ||
    (merchant.name && (merchant.name.toLowerCase().includes("dental") || merchant.name.toLowerCase().includes("dentist"))));

  const isSportsNutrition = bType === "sports_nutrition" ||
    (merchant.name && (
      merchant.name.toLowerCase().includes("nutrition") ||
      merchant.name.toLowerCase().includes("supplement") ||
      merchant.name.toLowerCase().includes("whey") ||
      merchant.name.toLowerCase().includes("protein") ||
      merchant.name.toLowerCase().includes("svas")
    )) ||
    (merchant.category && (
      merchant.category.toLowerCase().includes("supplement") ||
      merchant.category.toLowerCase().includes("nutrition") ||
      merchant.category.toLowerCase().includes("vitamin")
    ));

  // If detected, ensure categoryPreset is definitively set
  if (isOptical && categoryPreset.id !== "optical_store") {
    categoryPreset = MASTER_KEYWORD_PRESETS.optical_store;
  } else if (isSareePalace && categoryPreset.id !== "saree_palace") {
    categoryPreset = MASTER_KEYWORD_PRESETS.saree_palace;
  } else if (isPetShop && categoryPreset.id !== "pet_shop") {
    categoryPreset = MASTER_KEYWORD_PRESETS.pet_shop;
  } else if (isPetClinic && categoryPreset.id !== "pet_clinic") {
    categoryPreset = MASTER_KEYWORD_PRESETS.pet_clinic;
  } else if (isDentalBusiness && categoryPreset.id !== "dental_clinic") {
    categoryPreset = MASTER_KEYWORD_PRESETS.dental_clinic;
  } else if (isSportsNutrition && categoryPreset.id !== "sports_nutrition") {
    categoryPreset = MASTER_KEYWORD_PRESETS.sports_nutrition;
  }

  // If merchant has saved profile in DB, parse and merge
  if (merchant.keywordProfile) {
    try {
      const parsed = JSON.parse(merchant.keywordProfile);
      const locality = Array.isArray(parsed.localityLandmarks) && parsed.localityLandmarks[0]
        ? parsed.localityLandmarks[0]
        : "Manjalpur";
      const cityName = merchant.city || parsed.city || "Vadodara";

      // Protective Auto-Heal: If saved profile was contaminated with human clinic data for a pet or dental merchant
      let effectiveCategoryKey = parsed.categoryKey || categoryPreset.id;
      let effectiveAllowedSeo = Array.isArray(parsed.allowedSeoEntities) && parsed.allowedSeoEntities.length > 0 ? parsed.allowedSeoEntities : categoryPreset.seoEntities;
      let effectiveStrictlyNotAllowed = Array.isArray(parsed.strictlyNotAllowed) && parsed.strictlyNotAllowed.length > 0 ? parsed.strictlyNotAllowed : categoryPreset.blacklist;
      let effectiveHeroServices = Array.isArray(parsed.heroServices) && parsed.heroServices.length > 0 ? parsed.heroServices.slice(0, 10) : categoryPreset.seoEntities.slice(0, 10);
      let effectiveHeroProducts = Array.isArray(parsed.heroProducts) && parsed.heroProducts.length > 0 ? parsed.heroProducts.slice(0, 10) : (categoryPreset.seoEntities.length > 10 ? categoryPreset.seoEntities.slice(10, 20) : categoryPreset.seoEntities.slice(0, 5));

      if (isOptical && (effectiveCategoryKey === "bakery" || effectiveCategoryKey === "restaurant" || effectiveCategoryKey === "clinic_doctor" || effectiveAllowedSeo.some((s: string) => s.toLowerCase().includes("cake") || s.toLowerCase().includes("pastry") || s.toLowerCase().includes("burger") || s.toLowerCase().includes("pizza")))) {
        effectiveCategoryKey = "optical_store";
        effectiveAllowedSeo = MASTER_KEYWORD_PRESETS.optical_store.seoEntities;
        effectiveStrictlyNotAllowed = MASTER_KEYWORD_PRESETS.optical_store.blacklist;
        effectiveHeroServices = MASTER_KEYWORD_PRESETS.optical_store.seoEntities.slice(0, 10);
        effectiveHeroProducts = MASTER_KEYWORD_PRESETS.optical_store.seoEntities.slice(10, 20);
      } else if (isSareePalace && (effectiveCategoryKey === "pet_clinic" || effectiveCategoryKey === "clinic_doctor" || effectiveAllowedSeo.some((s: string) => s.toLowerCase().includes("vaccination") || s.toLowerCase().includes("puppy") || s.toLowerCase().includes("deworming")))) {
        effectiveCategoryKey = "saree_palace";
        effectiveAllowedSeo = MASTER_KEYWORD_PRESETS.saree_palace.seoEntities;
        effectiveStrictlyNotAllowed = MASTER_KEYWORD_PRESETS.saree_palace.blacklist;
        effectiveHeroServices = MASTER_KEYWORD_PRESETS.saree_palace.seoEntities.slice(0, 10);
        effectiveHeroProducts = MASTER_KEYWORD_PRESETS.saree_palace.seoEntities.slice(10, 20);
      } else if (isPetShop && (effectiveCategoryKey === "pet_clinic" || effectiveCategoryKey === "clinic_doctor" || effectiveAllowedSeo.some((s: string) => s.toLowerCase().includes("mbbs") || s.toLowerCase().includes("surgery") || s.toLowerCase().includes("vaccination") || s.toLowerCase().includes("physician")))) {
        effectiveCategoryKey = "pet_shop";
        effectiveAllowedSeo = MASTER_KEYWORD_PRESETS.pet_shop.seoEntities;
        effectiveStrictlyNotAllowed = MASTER_KEYWORD_PRESETS.pet_shop.blacklist;
        effectiveHeroServices = [
          "Pet Grooming",
          "Pet Grooming in Vadodara",
          "Pet Shop in Vadodara",
          "Best Pet Store in Vadodara",
          "Puppies for Sale in Vadodara",
          "Professional dog bath and medicated anti-tick wash",
          "Hygienic cat grooming and detangling fur spa",
          "Painless pet nail trimming and paw pad massage",
          "Welcoming pet-friendly cafe atmosphere",
          "Cozy cat cuddle lounge and interactive playtime"
        ];
        effectiveHeroProducts = [
          "Dog Food",
          "Cat Food",
          "Fish Food",
          "Dog Biscuits",
          "Cat biscuit",
          "Birds",
          "Dog",
          "Cat",
          "Pet Food Shop in Vadodara Pet Store",
          "Royal Canin dog food and puppy nutrition"
        ];
      } else if (isPetClinic && (effectiveCategoryKey === "clinic_doctor" || effectiveAllowedSeo.some((s: string) => s.toLowerCase().includes("mbbs") || s.toLowerCase().includes("physician") || s.toLowerCase().includes("routine full body")))) {
        effectiveCategoryKey = "pet_clinic";
        effectiveAllowedSeo = MASTER_KEYWORD_PRESETS.pet_clinic.seoEntities;
        effectiveStrictlyNotAllowed = MASTER_KEYWORD_PRESETS.pet_clinic.blacklist;
        effectiveHeroServices = MASTER_KEYWORD_PRESETS.pet_clinic.seoEntities.slice(0, 10);
        effectiveHeroProducts = MASTER_KEYWORD_PRESETS.pet_clinic.seoEntities.slice(10, 20);
      } else if (isDentalBusiness && (effectiveCategoryKey === "clinic_doctor" || effectiveAllowedSeo.some((s: string) => s.toLowerCase().includes("mbbs") || s.toLowerCase().includes("physician")))) {
        effectiveCategoryKey = "dental_clinic";
        effectiveAllowedSeo = MASTER_KEYWORD_PRESETS.dental_clinic.seoEntities;
        effectiveStrictlyNotAllowed = MASTER_KEYWORD_PRESETS.dental_clinic.blacklist;
        effectiveHeroServices = MASTER_KEYWORD_PRESETS.dental_clinic.seoEntities.slice(0, 10);
        effectiveHeroProducts = MASTER_KEYWORD_PRESETS.dental_clinic.seoEntities.slice(10, 20);
      }

      return {
        categoryKey: effectiveCategoryKey,
        businessName: merchant.name || parsed.businessName || "Local Business",
        gbpPrimaryCategory: parsed.gbpPrimaryCategory || categoryPreset.gbpCategory,
        city: cityName,
        localityLandmarks: Array.isArray(parsed.localityLandmarks) ? parsed.localityLandmarks : ["Main Market"],
        audiencePersona: (isPetShop || isPetClinic) ? "Pet_Owner" : isDentalBusiness ? "Dental_Patient" : (parsed.audiencePersona || categoryPreset.audiencePersona),
        serviceMode: parsed.serviceMode || categoryPreset.serviceMode,
        allowedSeoEntities: effectiveAllowedSeo,
        allowedAeoAnswers: Array.isArray(parsed.allowedAeoAnswers) && parsed.allowedAeoAnswers.length > 0 ? parsed.allowedAeoAnswers : categoryPreset.aeoAnswers,
        allowedGeoContext: Array.isArray(parsed.allowedGeoContext) && parsed.allowedGeoContext.length > 0 ? parsed.allowedGeoContext : categoryPreset.geoContext,
        strictlyNotAllowed: effectiveStrictlyNotAllowed,
        heroServices: effectiveHeroServices,
        heroProducts: effectiveHeroProducts,
        pastPublicReviews: Array.isArray(parsed.pastPublicReviews) ? parsed.pastPublicReviews : [],
        autoExtractedKeywords: parsed.autoExtractedKeywords || generateAutoKeywordsForLocation(
          effectiveCategoryKey,
          locality,
          cityName,
          merchant.name || parsed.businessName || ""
        )
      };
    } catch (_) {}
  }

  // Fallback to fresh preset defaults
  return {
    categoryKey: categoryPreset.id,
    businessName: merchant.name || "Local Business",
    gbpPrimaryCategory: categoryPreset.gbpCategory,
    city: merchant.city || "Vadodara",
    localityLandmarks: ["Manjalpur", "Eva Mall", "Near Station"],
    audiencePersona: categoryPreset.audiencePersona,
    serviceMode: categoryPreset.serviceMode,
    allowedSeoEntities: [...categoryPreset.seoEntities],
    allowedAeoAnswers: [...categoryPreset.aeoAnswers],
    allowedGeoContext: [...categoryPreset.geoContext],
    strictlyNotAllowed: [...categoryPreset.blacklist],
    heroServices: [...categoryPreset.seoEntities.slice(0, 10)],
    heroProducts: [...(categoryPreset.seoEntities.length > 10 ? categoryPreset.seoEntities.slice(10, 20) : categoryPreset.seoEntities.slice(0, 5))],
    autoExtractedKeywords: generateAutoKeywordsForLocation(
      categoryPreset.id,
      "Manjalpur",
      merchant.city || "Vadodara",
      merchant.name || "Local Business"
    )
  };
}
