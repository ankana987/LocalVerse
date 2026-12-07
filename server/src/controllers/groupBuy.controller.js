const service = require('../services/groupBuy.service');

const wrap = (fn) => async (req, res) => {
  try { res.json(await fn(req)); }
  catch (e) { res.status(e.status || 500).json({ message: e.status ? e.message : 'Server error' }); }
};
// req.user.id must come from the team's auth middleware, never the request body
module.exports = {
  list: wrap((req) => service.list(req.query)),
  getOne: wrap((req) => service.getById(req.params.id)),
  create: wrap((req) => service.create(req.user.id, req.body)),
  join: wrap((req) => service.join(req.params.id, req.user.id)),
};
