/**
 * Centralized SEO & Keyword Configuration for Sai Samarth Tours Bangalore
 * 
 * Defines unique page-wise primary keywords, secondary keywords, titles,
 * meta descriptions, canonical URLs, and Open Graph metadata for all
 * public routes (Core pages, Tour Packages, Destinations, and Blogs).
 */

export type { PageSEOConfig } from './seoConfigData';

export {
  CORE_PAGES_SEO,
  DESTINATION_PAGES_SEO,
  PACKAGE_PAGES_SEO,
  BLOG_PAGES_SEO,
  getSEOForRoute,
  getSEOForPackage,
  getSEOForBlog,
  getAllPagesSEO
} from './seoConfigData.js';
