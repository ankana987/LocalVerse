const stringFields = ['name', 'description', 'image', 'category'];
const allowedFields = new Set([...stringFields, 'price', 'availability']);

function validateProductPayload(payload, { partial = false } = {}) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { body: 'A JSON object is required' };
  }

  const errors = {};
  const fields = Object.keys(payload);

  for (const field of fields) {
    if (!allowedFields.has(field)) {
      errors[field] = 'This field is not allowed';
    }
  }

  if (partial && fields.length === 0) {
    errors.body = 'At least one field is required';
  }

  if (!partial && (typeof payload.name !== 'string' || !payload.name.trim())) {
    errors.name = 'This field is required';
  }

  for (const field of stringFields) {
    if (payload[field] !== undefined && typeof payload[field] !== 'string') {
      errors[field] = 'Must be a string';
    }
  }

  if (
    (!partial && payload.price === undefined) ||
    (payload.price !== undefined &&
      (typeof payload.price !== 'number' || !Number.isFinite(payload.price) || payload.price < 0))
  ) {
    errors.price = 'Must be a non-negative number';
  }

  if (payload.availability !== undefined && typeof payload.availability !== 'boolean') {
    errors.availability = 'Must be a boolean';
  }

  return errors;
}

module.exports = validateProductPayload;
