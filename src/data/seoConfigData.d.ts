export interface PageSEOConfig {
  path: string;
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: 'website' | 'article' | 'product';
  h1: string;
}

export declare const CORE_PAGES_SEO: Record<string, PageSEOConfig>;
export declare const DESTINATION_PAGES_SEO: Record<string, PageSEOConfig>;
export declare const PACKAGE_PAGES_SEO: Record<string, PageSEOConfig>;
export declare const BLOG_PAGES_SEO: Record<string, PageSEOConfig>;

export declare function getSEOForRoute(pathname: string): PageSEOConfig | undefined;
export declare function getSEOForPackage(packageIdOrSlug: string): PageSEOConfig | undefined;
export declare function getSEOForBlog(blogSlugOrId: string): PageSEOConfig | undefined;
export declare function getAllPagesSEO(): PageSEOConfig[];
