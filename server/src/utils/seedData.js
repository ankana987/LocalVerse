const User = require('../models/User');
const Business = require('../models/Business');
const Product = require('../models/Product');
const GroupBuy = require('../models/GroupBuy');
const { hashPassword } = require('./authTokens');

async function ensureDemoUsers() {
  const usersToEnsure = [
    {
      name: 'Maya Lin',
      email: 'demo@localverse.app',
      role: 'customer',
      area: 'Riverside',
    },
    {
      name: 'Aria Patel',
      email: 'seller@localverse.app',
      role: 'seller',
      area: 'Riverside',
    },
  ];

  const createdUsers = {};
  for (const entry of usersToEnsure) {
    let user = await User.findOne({ email: entry.email });
    if (!user) {
      user = await User.create({
        ...entry,
        passwordHash: hashPassword('localverse123'),
      });
    }
    createdUsers[entry.email] = user;
  }
  return createdUsers;
}

async function seedIfEmpty() {
  const users = await ensureDemoUsers();
  const seller = users['seller@localverse.app'];

  const businessCount = await Business.countDocuments();
  if (businessCount > 0) {
    return;
  }

  const sampleBusinesses = [
    {
      name: 'Sunday Hearth Bakery',
      category: 'Food & drink',
      area: 'Riverside',
      address: '14 Riverwalk Lane',
      contact: 'hello@sundayhearth.local',
      description: 'Slow-fermented sourdough, seasonal fruit galettes, and warm morning pastries baked fresh daily.',
      ownerId: String(seller._id),
    },
    {
      name: 'Moss & Kiln Studio',
      category: 'Arts & crafts',
      area: 'Maple Quarter',
      address: '88 Maple Grove Ave',
      contact: 'studio@mossandkiln.local',
      description: 'Small-batch stoneware mugs, botanical planters, and hand-glazed ceramic tableware made in-house.',
      ownerId: String(seller._id),
    },
    {
      name: 'Harbor Harvest Pantry',
      category: 'Grocery & market',
      area: 'Harbor District',
      address: '5 Pierfront Market',
      contact: 'orders@harborharvest.local',
      description: 'Neighborhood zero-waste pantry offering local honey, cold-pressed oils, roasted beans, and farm produce.',
      ownerId: String(seller._id),
    },
    {
      name: 'Moonleaf Apothecary',
      category: 'Health & wellness',
      area: 'Oakwood',
      address: '210 Oakwood Terrace',
      contact: 'care@moonleaf.local',
      description: 'Botanical bath soaks, calming herbal teas, and small-batch essential oil blends.',
      ownerId: String(seller._id),
    },
  ];

  const businesses = await Business.insertMany(sampleBusinesses);

  const sampleProducts = [
    {
      businessId: businesses[0]._id,
      name: 'Country Rosemary Sourdough',
      category: 'Bakery',
      price: 8.5,
      description: '36-hour naturally leavened loaf with blistered crust, sea salt flakes, and fresh garden rosemary.',
      availability: true,
    },
    {
      businessId: businesses[0]._id,
      name: 'Cardamom Morning Buns (Box of 4)',
      category: 'Pastry',
      price: 14.0,
      description: 'Flaky laminated brioche swirls dusted with freshly ground green cardamom and orange zest.',
      availability: true,
    },
    {
      businessId: businesses[1]._id,
      name: 'Speckled Pour-Over Mug',
      category: 'Ceramics',
      price: 28.0,
      description: 'Wheel-thrown stoneware mug finished in satin sage glaze; dishwasher and microwave safe.',
      availability: true,
    },
    {
      businessId: businesses[1]._id,
      name: 'Terracotta Herb Planter Trio',
      category: 'Homeware',
      price: 42.0,
      description: 'Set of three breathable clay pots with matching drip trays sized for kitchen windowsill herbs.',
      availability: true,
    },
    {
      businessId: businesses[2]._id,
      name: 'Wildflower Raw Honey Jar',
      category: 'Pantry',
      price: 16.0,
      description: 'Unfiltered neighborhood rooftop and meadow honey harvested in small seasonal batches.',
      availability: true,
    },
    {
      businessId: businesses[3]._id,
      name: 'Lavender & Oat Bath Soak',
      category: 'Wellness',
      price: 19.5,
      description: 'Soothing colloidal oatmeal and dried French lavender petals for evening relaxation.',
      availability: true,
    },
  ];

  const products = await Product.insertMany(sampleProducts);

  const groupBuyCount = await GroupBuy.countDocuments();
  if (groupBuyCount === 0 && products.length >= 2) {
    const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const tenDays = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000);
    await GroupBuy.insertMany([
      {
        productId: products[1]._id,
        businessId: businesses[0]._id,
        createdByUserId: seller._id,
        targetQuantity: 8,
        currentQuantity: 3,
        deadline: nextWeek,
        status: 'ACTIVE',
        offerDetails: '20% neighborhood bundle discount when 8 neighbors order Sunday morning pastry boxes together.',
      },
      {
        productId: products[4]._id,
        businessId: businesses[2]._id,
        createdByUserId: seller._id,
        targetQuantity: 6,
        currentQuantity: 2,
        deadline: tenDays,
        status: 'ACTIVE',
        offerDetails: 'Bulk jar refill rate with free neighborhood pickup at Harbor Market.',
      },
    ]);
  }

  console.log('Seeded initial LocalVerse demo users, businesses, products, and group buys');
}

module.exports = {
  seedIfEmpty,
};
