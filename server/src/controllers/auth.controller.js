const User = require('../models/User');
const { hashPassword, verifyPassword, signToken } = require('../utils/authTokens');

function formatUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    area: user.area || '',
  };
}

function buildAuthPayload(user) {
  const formatted = formatUser(user);
  const token = signToken({
    sub: formatted.id,
    email: formatted.email,
    name: formatted.name,
    role: formatted.role,
  });

  return { token, user: formatted };
}

async function register(req, res) {
  const email = req.body.email.toLowerCase();
  const existing = await User.findOne({ email }).select('_id');
  if (existing) {
    return res.status(409).json({
      success: false,
      message: 'An account with this email already exists',
    });
  }

  const user = await User.create({
    name: req.body.name,
    email,
    passwordHash: hashPassword(req.body.password),
    role: req.body.role || 'customer',
    area: req.body.area || '',
  });

  return res.status(201).json({
    success: true,
    data: buildAuthPayload(user),
  });
}

async function login(req, res) {
  const email = req.body.email.toLowerCase();
  const user = await User.findOne({ email }).select('+passwordHash');

  if (!user || !verifyPassword(req.body.password, user.passwordHash)) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password',
    });
  }

  return res.json({
    success: true,
    data: buildAuthPayload(user),
  });
}

async function getCurrentUser(req, res) {
  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User account not found',
    });
  }

  return res.json({
    success: true,
    data: { user: formatUser(user) },
  });
}

module.exports = {
  register,
  login,
  getCurrentUser,
};
