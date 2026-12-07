const { z } = require('zod');

const opt = (n) => z.string().trim().max(n).optional().default('');

const marketingCopySchema = z.object({
  productName: z.string().trim().min(1, 'Required').max(120),
  productDetails: z.string().trim().min(1, 'Required').max(1500),
  targetAudience: opt(200),
  tone: opt(60),
  offerDetails: opt(500),
  productId: z.string().trim().optional(),
  businessId: z.string().trim().optional(),
});

module.exports = { marketingCopySchema };
