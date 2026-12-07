const { verifyToken } = require('../utils/authTokens');

function extractBearerUser(req) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  const payload = verifyToken(token);
  if (!payload || !payload.sub) return null;

  return {
    id: payload.sub,
    email: payload.email,
    name: payload.name,
    role: payload.role || 'customer',
  };
}

function requireAuth(req, res, next) {
  const user = extractBearerUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Authentication required' });
  }

  req.user = user;
  next();
}

function optionalAuth(req, res, next) {
  const user = extractBearerUser(req);
  if (user) {
    req.user = user;
  }
  next();
}

requireAuth.optionalAuth = optionalAuth;

module.exports = requireAuth;
