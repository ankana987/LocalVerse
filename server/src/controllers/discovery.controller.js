const discoveryService = require('../services/discovery.service');

const allowedQueryFields = ['q', 'area', 'category'];

async function searchBusinesses(req, res) {
  const filters = {};

  for (const field of allowedQueryFields) {
    const value = req.query[field];
    if (value === undefined) continue;

    if (typeof value !== 'string') {
      return res.status(400).json({
        success: false,
        message: `The ${field} filter must be a single value`,
      });
    }

    const trimmedValue = value.trim();
    if (trimmedValue.length > 120) {
      return res.status(400).json({
        success: false,
        message: `The ${field} filter must be 120 characters or fewer`,
      });
    }
    if (trimmedValue) filters[field] = trimmedValue;
  }

  const businesses = await discoveryService.searchBusinesses(filters);
  res.json({ success: true, data: businesses });
}

module.exports = { searchBusinesses };
