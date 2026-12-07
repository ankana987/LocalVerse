const allowedFields = new Set([
  'name',
  'category',
  'description',
  'contact',
  'area',
  'address',
  'ownerId',
]);
const requiredFields = ['name', 'category', 'area'];

function validateBusinessPayload(payload, { partial = false } = {}) {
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

  for (const field of requiredFields) {
    if (!partial && (typeof payload[field] !== 'string' || !payload[field].trim())) {
      errors[field] = 'This field is required';
    }
  }

  for (const field of allowedFields) {
    if (payload[field] !== undefined && typeof payload[field] !== 'string') {
      errors[field] = 'Must be a string';
    }
  }

  return errors;
}

module.exports = validateBusinessPayload;
