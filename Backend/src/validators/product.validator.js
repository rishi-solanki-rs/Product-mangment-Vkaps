const { z } = require('zod');

const toNumber = (value) => {
  if (typeof value === 'string' && value.trim() !== '') {
    return Number(value);
  }
  return value;
};

const toBoolean = (value) => {
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (['true', '1', 'yes', 'on'].includes(normalized)) {
      return true;
    }

    if (['false', '0', 'no', 'off'].includes(normalized)) {
      return false;
    }
  }

  return value;
};

const productSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters long'),
  price: z.preprocess(
    toNumber,
    z.number({ invalid_type_error: 'Price is required' }).positive('Price must be greater than 0')
  ),
  category: z.string().trim().min(1, 'Category is required'),
  inStock: z.preprocess(toBoolean, z.boolean().default(true)),
});

const validateProduct = (payload) => {
  const result = productSchema.safeParse(payload);

  if (!result.success) {
    const message = result.error.issues.map((issue) => issue.message).join(', ');
    const error = new Error(message);
    error.statusCode = 400;
    error.details = result.error.flatten();
    throw error;
  }

  return result.data;
};

module.exports = {
  validateProduct,
};
