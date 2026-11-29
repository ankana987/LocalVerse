const { z } = require('zod');

const createGroupBuySchema = z.object({
  productId: z.string().trim().min(1, 'productId required'),
  businessId: z.string().trim().min(1, 'businessId required'),
  targetQuantity: z.coerce.number().int().positive().max(100000), // = number of participants
  deadline: z.coerce.date().refine(d => d > new Date(), 'Deadline must be in the future'),
  offerDetails: z.string().trim().max(500).optional().default(''),
});

module.exports = { createGroupBuySchema };
