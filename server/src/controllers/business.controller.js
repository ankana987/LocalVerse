const Business = require('../models/Business');
const validateBusinessPayload = require('../validators/business.validator');

function sendValidationError(res, errors) {
  return res.status(400).json({
    success: false,
    message: 'Validation failed',
    errors,
  });
}

async function createBusiness(req, res) {
  const errors = validateBusinessPayload(req.body);
  if (Object.keys(errors).length > 0) {
    return sendValidationError(res, errors);
  }

  const payload = { ...req.body };
  if (!payload.ownerId && req.user?.id) {
    payload.ownerId = req.user.id;
  }

  const business = await Business.create(payload);
  res.status(201).json({ success: true, data: business });
}

async function listBusinesses(req, res) {
  const businesses = await Business.find().sort({ createdAt: -1 });
  res.json({ success: true, data: businesses });
}

async function getBusiness(req, res) {
  const business = await Business.findById(req.params.id);
  if (!business) {
    return res.status(404).json({ success: false, message: 'Business not found' });
  }

  res.json({ success: true, data: business });
}

async function updateBusiness(req, res) {
  const errors = validateBusinessPayload(req.body, { partial: true });
  if (Object.keys(errors).length > 0) {
    return sendValidationError(res, errors);
  }

  const business = await Business.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!business) {
    return res.status(404).json({ success: false, message: 'Business not found' });
  }

  res.json({ success: true, data: business });
}

module.exports = {
  createBusiness,
  listBusinesses,
  getBusiness,
  updateBusiness,
};
