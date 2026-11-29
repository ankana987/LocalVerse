const Business = require('../models/Business');
const Product = require('../models/Product');

const categoryPatterns = {
  food: 'food|restaurant|drink|cafe|bakery',
  grocery: 'grocery|market',
  fashion: 'fashion|accessor',
  electronics: 'electronic|technology|tech',
  beauty: 'beauty|salon|cosmetic|spa',
  services: 'service',
};

const groupedCategoryPattern = Object.values(categoryPatterns).join('|');

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function addCategoryFilter(clauses, category) {
  if (category.startsWith('custom:')) {
    const exactCategory = category.slice('custom:'.length);
    clauses.push({
      category: new RegExp(`^${escapeRegex(exactCategory)}$`, 'i'),
    });
    return;
  }

  if (category === 'other') {
    clauses.push({
      category: { $not: new RegExp(groupedCategoryPattern, 'i') },
    });
    return;
  }

  const categoryPattern = categoryPatterns[category];
  if (categoryPattern) {
    clauses.push({ category: new RegExp(categoryPattern, 'i') });
    return;
  }

  clauses.push({ category: new RegExp(`^${escapeRegex(category)}$`, 'i') });
}

async function searchBusinesses({ q, area, category }) {
  const clauses = [];

  if (q) {
    const queryPattern = new RegExp(escapeRegex(q), 'i');
    const productBusinessIds = await Product.distinct('businessId', {
      $or: [
        { name: queryPattern },
        { category: queryPattern },
        { description: queryPattern },
      ],
    });

    clauses.push({
      $or: [
        { name: queryPattern },
        { category: queryPattern },
        { area: queryPattern },
        { _id: { $in: productBusinessIds } },
      ],
    });
  }

  if (area) {
    clauses.push({ area: new RegExp(`^${escapeRegex(area)}$`, 'i') });
  }

  if (category) addCategoryFilter(clauses, category);

  const filter = clauses.length ? { $and: clauses } : {};
  return Business.find(filter).sort({ name: 1 });
}

module.exports = { searchBusinesses };
