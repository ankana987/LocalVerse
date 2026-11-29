import { generateMarketingCopy } from '../services/gemini.service.js';
export async function marketingCopy(req, res) {
  try {
    res.json(await generateMarketingCopy(req.body));
  } catch (e) {
    res.status(e.status || 500).json({ message: e.status ? e.message : 'Generation failed' });
  }
}
