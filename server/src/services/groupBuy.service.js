const mongoose = require('mongoose');
const GroupBuy = require('../models/GroupBuy');

const err = (status, message) => Object.assign(new Error(message), { status });
const expireStale = () => GroupBuy.updateMany({ status: 'ACTIVE', deadline: { $lte: new Date() } }, { status: 'EXPIRED' });

// Checks Member 2's models if registered under these names; otherwise only validates the id format.
async function assertExists(modelName, id) {
  if (!mongoose.isValidObjectId(id)) throw err(400, `Invalid ${modelName} id`);
  if (mongoose.modelNames().includes(modelName) && !(await mongoose.model(modelName).exists({ _id: id })))
    throw err(404, `${modelName} not found`);
}

async function list({ status, productId, businessId }) {
  await expireStale();
  const q = {};
  if (status) q.status = status;
  if (productId) q.productId = productId;
  if (businessId) q.businessId = businessId;
  return GroupBuy.find(q).sort({ createdAt: -1 }).select('-participants').lean();
}

async function getById(id) {
  if (!mongoose.isValidObjectId(id)) throw err(400, 'Invalid id');
  await expireStale();
  const g = await GroupBuy.findById(id).select('-participants').lean();
  if (!g) throw err(404, 'Group buy not found');
  return g;
}

async function create(userId, data) {
  await assertExists('Product', data.productId);
  await assertExists('Business', data.businessId);
  return GroupBuy.create({ ...data, createdByUserId: userId }); // creator = organizer, not auto-joined
}

async function join(id, userId) {
  if (!mongoose.isValidObjectId(id)) throw err(400, 'Invalid id');
  await expireStale();
  // Atomic: succeeds only if active, not expired, and user not already joined
  const g = await GroupBuy.findOneAndUpdate(
    { _id: id, status: 'ACTIVE', deadline: { $gt: new Date() }, participants: { $ne: userId } },
    { $addToSet: { participants: userId }, $inc: { currentQuantity: 1 } },
    { new: true }
  );
  if (!g) {
    const cur = await GroupBuy.findById(id).lean();
    if (!cur) throw err(404, 'Group buy not found');
    if (cur.participants.some(p => String(p) === String(userId))) throw err(409, 'You already joined this offer');
    throw err(400, `Offer is ${cur.status.toLowerCase()} and cannot be joined`);
  }
  const done = await GroupBuy.findOneAndUpdate(
    { _id: id, status: 'ACTIVE', $expr: { $gte: ['$currentQuantity', '$targetQuantity'] } },
    { status: 'COMPLETED' }, { new: true });
  const f = done || g;
  return { groupBuyId: f._id, currentQuantity: f.currentQuantity, targetQuantity: f.targetQuantity, status: f.status, deadline: f.deadline };
}

module.exports = { list, getById, create, join };
