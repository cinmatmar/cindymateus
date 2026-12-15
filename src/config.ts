// Single place for the values Cindy will send later.
export const SITE = {
  name: 'Cindy Mateus',
  url: process.env.SITE_URL || 'https://cindymateus.com',
    booking: 'https://cal.com/cindymateus/initial-consultation', // booking link (Cal.com)
  email: 'hello@cindymateus.com',
  instagram: '@cindymateusweb',
  instagramUrl: 'https://www.instagram.com/cindymateusweb/',
  tiktok: '@cindy.mateus.digital',
  tiktokUrl: 'https://www.tiktok.com/@cindy.mateus.digital',
  year: 2026,
  // Google Analytics 4. Loaded only after the visitor accepts cookies.
  gaId: 'G-HMMXB4K88W',
  // Staging builds set PUBLIC_NOINDEX=1 so search engines ignore them.
  noindex: process.env.PUBLIC_NOINDEX === '1',
};
