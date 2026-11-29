const path = require('path');
const root = process.env.ROOT_DIR || path.join(__dirname, '..');
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'file:' + path.join(root, 'prisma', 'dev.db');
}
const { PrismaClient } = require(path.join(root, 'node_modules', '@prisma', 'client'));
const prisma = new PrismaClient();

async function main() {
  console.log('Provisioning / Updating Digital Business Card for Shreenath Rajwadi Silk Palace...');

  const merchant = await prisma.merchant.findFirst({
    where: {
      OR: [
        { email: 'kumawatvasu92@gmail.com' },
        { email: 'KumawatVasu92@gmail.com' },
        { whatsappPhone: '919898909032' },
        { name: { contains: 'Shreenath Rajwadi' } }
      ]
    }
  });

  if (!merchant) {
    throw new Error('Merchant Shreenath Rajwadi Silk Palace not found in database!');
  }

  const logoPath = merchant.logoUrl || '/uploads/1794889682928-Gemini_Generated_Image_trqjugtrqjugtrqj__1_.png';
  const slug = 'shreenath-rajwadi-silk-palace';

  const orderingLinks = JSON.stringify([
    {
      platform: 'whatsapp',
      label: 'WhatsApp',
      sublabel: 'Inquire & Order',
      url: 'https://wa.me/919898909032?text=Hi%20Shreenath%20Rajwadi%20Silk%20Palace%2C%20I%20would%20like%20to%20see%20your%20latest%20Saree%20collection.',
      color: '#16a34a'
    },
    {
      platform: 'catalog',
      label: 'VIP Group',
      sublabel: 'Join WhatsApp',
      url: 'https://customerpilot.in/wg/shreenath-rajwadi-silk-palace',
      color: '#7c3aed'
    },
    {
      platform: 'directions',
      label: 'Store Visit',
      sublabel: 'Manjalpur Map',
      url: 'https://maps.app.goo.gl/nvuMveZ9R297f3E38',
      color: '#d97706'
    }
  ]);

  const cardData = {
    merchantId: merchant.id,
    slug,
    isActive: true,
    theme: JSON.stringify({
      style: 'champagne_luxury',
      subscribed: true,
      googleReviewLink: null
    }),
    displayName: 'Shreenath Rajwadi Silk Palace',
    subCategories: 'Rajwadi Silk Sarees • Bridal Lehengas • Festive Wear • Exclusive Weaves',
    logoUrl: logoPath,
    locationShort: 'Manjalpur, Vadodara',
    locationState: 'Gujarat - 390011',
    businessHours: '10:00 AM – 9:00 PM',
    deliveryInfo: 'Store Walk-in • Vadodara',
    whatsappNumber: '919898909032',
    phoneNumber: '+91 98989 09032',
    email: 'kumawatvasu92@gmail.com',
    instagramUrl: 'https://www.instagram.com/shreenath_rajwadi_2017/',
    facebookUrl: 'https://www.facebook.com/shreenathrajwadisilkpalace/',
    youtubeUrl: null,
    googleMapsUrl: 'https://maps.app.goo.gl/nvuMveZ9R297f3E38',
    websiteUrl: 'https://customerpilot.in/wg/shreenath-rajwadi-silk-palace',
    orderingLinks,
    googleRating: 5.0,
    googleReviewsCnt: 0,
    googlePlaceId: 'subscribed'
  };

  // Update merchant address/name cleanly as well if needed
  await prisma.merchant.update({
    where: { id: merchant.id },
    data: {
      name: 'Shreenath Rajwadi Silk Palace',
      address: 'A/23-24, Aakar Complex, Opp. Shree Hari Party Plot, Manjalpur, Vadodara, Gujarat 390011',
      businessTiming: '10:00 AM – 9:00 PM (All 7 Days)',
      plan: 'gear6',
      status: 'active',
      logoUrl: logoPath
    }
  });

  const existing = await prisma.digitalBusinessCard.findFirst({
    where: {
      OR: [{ merchantId: merchant.id }, { slug }]
    }
  });

  let card;
  if (existing) {
    card = await prisma.digitalBusinessCard.update({
      where: { id: existing.id },
      data: cardData
    });
    console.log('Updated DigitalBusinessCard:', card.id, card.slug);
  } else {
    card = await prisma.digitalBusinessCard.create({
      data: cardData
    });
    console.log('Created DigitalBusinessCard:', card.id, card.slug);
  }

  console.log('Card Details Verified:', JSON.stringify({
    id: card.id,
    slug: card.slug,
    displayName: card.displayName,
    locationShort: card.locationShort,
    locationState: card.locationState,
    businessHours: card.businessHours,
    whatsappNumber: card.whatsappNumber,
    phoneNumber: card.phoneNumber,
    email: card.email,
    instagramUrl: card.instagramUrl,
    googleMapsUrl: card.googleMapsUrl,
    googlePlaceId: card.googlePlaceId
  }, null, 2));
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
