const Business = require('../models/Business');
const Product = require('../models/Product');
const validateProductPayload = require('../validators/product.validator');

function sendValidationError(res, errors) {
  return res.status(400).json({
    success: false,
    message: 'Validation failed',
    errors,
  });
}

async function createProduct(req, res) {
  const errors = validateProductPayload(req.body);
  if (Object.keys(errors).length > 0) {
    return sendValidationError(res, errors);
  }

  const business = await Business.findById(req.params.businessId);
  if (!business) {
    return res.status(404).json({ success: false, message: 'Business not found' });
  }

  const product = await Product.create({
    ...req.body,
    businessId: business._id,
  });
  res.status(201).json({ success: true, data: product });
}

async function listProductsForBusiness(req, res) {
  const business = await Business.findById(req.params.businessId).select('_id');
  if (!business) {
    return res.status(404).json({ success: false, message: 'Business not found' });
  }

  const products = await Product.find({ businessId: business._id }).sort({ createdAt: -1 });
  res.json({ success: true, data: products });
}

async function getProduct(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  res.json({ success: true, data: product });
}

async function listProducts(req, res) {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json({ success: true, data: products });
}

async function updateProduct(req, res) {
  const errors = validateProductPayload(req.body, { partial: true });
  if (Object.keys(errors).length > 0) {
    return sendValidationError(res, errors);
  }

  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  res.json({ success: true, data: product });
}

async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  res.json({ success: true, message: 'Product deleted' });
}

module.exports = {
  createProduct,
  listProducts,
  listProductsForBusiness,
  getProduct,
  updateProduct,
  deleteProduct,
};
