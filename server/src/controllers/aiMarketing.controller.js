const { generateMarketingCopy } = require('../services/gemini.service');

async function marketingCopy(req, res) {
  try {
    res.json(await generateMarketingCopy(req.body));
  } catch (e) {
    res.status(e.status || 500).json({ message: e.status ? e.message : 'Generation failed' });
  }
}

module.exports = { marketingCopy };
