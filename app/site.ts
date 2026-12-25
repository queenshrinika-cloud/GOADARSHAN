// Set SITE_URL to your permanent https:// domain in Vercel.
const configured = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://goadarshanbustours.vercel.app');
export const siteUrl = new URL(configured).origin;
export const phone = '+917261960822';
export const whatsapp = 'https://wa.me/917261960822';
