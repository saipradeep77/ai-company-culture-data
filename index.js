const data = require('./data.json');

/**
 * Get all companies
 * @returns {Object} All 49 companies with culture data
 */
function getAllCompanies() {
  return data;
}

/**
 * Get a specific company by slug
 * @param {string} slug - Company slug (e.g., 'anthropic', 'openai')
 * @returns {Object|null} Company data or null if not found
 */
function getCompany(slug) {
  return data[slug] || null;
}

/**
 * Filter companies by culture value
 * @param {string} value - Culture value (e.g., 'remote', 'async', 'flat', 'eng-driven')
 * @returns {Object} Companies that have this culture value
 */
function filterByValue(value) {
  const result = {};
  for (const [slug, company] of Object.entries(data)) {
    if (company.values.includes(value)) result[slug] = company;
  }
  return result;
}

/**
 * Get companies sorted by Glassdoor rating
 * @param {number} minRating - Minimum Glassdoor rating (default: 0)
 * @returns {Array} Sorted array of [slug, data] pairs
 */
function topRated(minRating = 0) {
  return Object.entries(data)
    .filter(([, c]) => c.glassdoor >= minRating)
    .sort((a, b) => b[1].glassdoor - a[1].glassdoor);
}

/**
 * Get companies sorted by work-life balance score
 * @param {number} minWLB - Minimum WLB score (default: 0)
 * @returns {Array} Sorted array of [slug, data] pairs
 */
function bestWLB(minWLB = 0) {
  return Object.entries(data)
    .filter(([, c]) => c.wlbScore >= minWLB)
    .sort((a, b) => b[1].wlbScore - a[1].wlbScore);
}

/**
 * Available culture values
 */
const VALUES = [
  'wlb', 'remote', 'flex-hours', 'async', 'deep-work', 'transparent',
  'flat', 'diverse', 'psych-safety', 'eng-driven', 'ship-fast',
  'open-source', 'learning', 'equity', 'product-impact', 'many-hats',
  'ethical-ai', 'social-impact'
];

module.exports = {
  getAllCompanies,
  getCompany,
  filterByValue,
  topRated,
  bestWLB,
  VALUES,
  data,
};
