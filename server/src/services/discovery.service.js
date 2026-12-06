const Business = require('../models/Business');
const Product = require('../models/Product');

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const AREA_COORDS = {
  riverside: { lat: 40.7282, lng: -74.0076 },
  'maple quarter': { lat: 40.7359, lng: -73.9911 },
  'harbor district': { lat: 40.7061, lng: -74.0087 },
  oakwood: { lat: 40.7484, lng: -73.9857 },
  downtown: { lat: 40.7128, lng: -74.006 },
  midtown: { lat: 40.7549, lng: -73.984 },
};

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function estimateDistanceKm(areaName, userLat, userLng) {
  if (!Number.isFinite(userLat) || !Number.isFinite(userLng)) return null;
  const key = String(areaName || '').trim().toLowerCase();
  const areaPoint = AREA_COORDS[key];
  if (!areaPoint) return null;
  return Number(haversineKm(userLat, userLng, areaPoint.lat, areaPoint.lng).toFixed(1));
}

async function discoverBusinesses({ area = '', category = '', q = '', lat, lng } = {}) {
  const filter = {};

  if (area && area.trim() && area.trim().toLowerCase() !== 'all') {
    filter.area = { $regex: escapeRegex(area.trim()), $options: 'i' };
  }

  if (category && category.trim() && category.trim().toLowerCase() !== 'all') {
    filter.category = { $regex: `^${escapeRegex(category.trim())}$`, $options: 'i' };
  }

  if (q && q.trim()) {
    const regex = { $regex: escapeRegex(q.trim()), $options: 'i' };
    filter.$or = [
      { name: regex },
      { category: regex },
      { area: regex },
      { description: regex },
      { address: regex },
    ];
  }

  const [businesses, allBusinesses, productCounts] = await Promise.all([
    Business.find(filter).sort({ createdAt: -1 }).lean(),
    Business.find().select('area category').lean(),
    Product.aggregate([
      { $match: { availability: { $ne: false } } },
      { $group: { _id: '$businessId', count: { $sum: 1 } } },
    ]),
  ]);

  const countMap = new Map(productCounts.map((row) => [String(row._id), row.count]));
  const parsedLat = lat !== undefined && lat !== '' ? Number(lat) : NaN;
  const parsedLng = lng !== undefined && lng !== '' ? Number(lng) : NaN;

  const results = businesses.map((business) => {
    const distance = estimateDistanceKm(business.area, parsedLat, parsedLng);
    return {
      ...business,
      businessId: String(business._id),
      productCount: countMap.get(String(business._id)) || 0,
      ...(distance !== null ? { distance } : {}),
    };
  });

  if (Number.isFinite(parsedLat) && Number.isFinite(parsedLng)) {
    results.sort((a, b) => (a.distance ?? Number.MAX_SAFE_INTEGER) - (b.distance ?? Number.MAX_SAFE_INTEGER));
  }

  const areas = [...new Set(allBusinesses.map((b) => b.area).filter(Boolean))].sort();
  const categories = [...new Set(allBusinesses.map((b) => b.category).filter(Boolean))].sort();

  return { results, areas, categories };
}

module.exports = {
  discoverBusinesses,
};
