// Single place for deployment settings. Change these when you get a custom domain.
export default {
  // Full origin of the deployed site (no trailing slash).
  site: process.env.SITE_URL || 'https://joshmakescoolshtuff.github.io',
  // Sub-path. '' (empty) for a user page (user.github.io) or a custom domain.
  base: process.env.SITE_BASE ?? '',
  // Decorative motif: 'aircraft' (rotating B-1B, jet transitions) or 'space' (constellation, rockets).
  motif: 'space',
  // Privacy-friendly visit counts (no cookies). Create a free account at https://www.goatcounter.com,
  // then put your code here, e.g. 'mysite' for https://mysite.goatcounter.com. Empty = no analytics.
  goatcounter: process.env.GOATCOUNTER || '',
  // Order of category filters.
  categoryOrder: ['hardware', 'software'],
};
