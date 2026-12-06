const discoveryService = require('../services/discovery.service');

async function searchDiscovery(req, res) {
  const data = await discoveryService.discoverBusinesses({
    area: req.query.area,
    category: req.query.category,
    q: req.query.q,
    lat: req.query.lat,
    lng: req.query.lng,
  });

  res.json({ success: true, data });
}

module.exports = {
  searchDiscovery,
};
