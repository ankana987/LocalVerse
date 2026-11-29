import * as svc from '../services/groupBuy.service.js';
const wrap = (fn) => async (req, res) => {
  try { res.json(await fn(req)); }
  catch (e) { res.status(e.status || 500).json({ message: e.status ? e.message : 'Server error' }); }
};
// req.user.id must come from the team's auth middleware, never the request body
export const list = wrap(req => svc.list(req.query));
export const getOne = wrap(req => svc.getById(req.params.id));
export const create = wrap(req => svc.create(req.user.id, req.body));
export const join = wrap(req => svc.join(req.params.id, req.user.id));
