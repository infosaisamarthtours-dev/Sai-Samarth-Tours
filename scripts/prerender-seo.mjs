import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  getSEOForRoute,
  getSEOForPackage,
  getSEOForBlog,
  CORE_PAGES_SEO,
  DESTINATION_PAGES_SEO,
  PACKAGE_PAGES_SEO,
  BLOG_PAGES_SEO
} from '../src/data/seoConfigData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
  console.error('dist directory not found. Please run npm run build first.');
  process.exit(1);
}

const templatePath = path.join(distDir, 'index.html');
const templateHtml = fs.readFileSync(templatePath, 'utf8');

// Package slugs mapping
const packageSlugsMap = {
  'shirdi-regular': 'shirdi-tour-package-from-bangalore',
  'shirdi-via-pune': 'shirdi-via-pune-tour-package-from-bangalore',
  'shirdi-via-mumbai': 'shirdi-via-mumbai-tour-package-from-bangalore',
  'shirdi-2-jyothirlinga': 'shirdi-with-2-jyotirlinga-tour-package-from-bangalore',
  'shirdi-3-jyothirlinga': 'shirdi-with-3-jyotirlinga-tour-package-from-bangalore',
  'kashi-ayodhya-prayagraj': 'kashi-ayodhya-prayagraj-tour-package-from-bangalore',
  'kashi-ayodhya': 'kashi-ayodhya-tour-package-from-bangalore',
  'kholapur-pandarpur': 'kolhapur-pandharpur-tour-package-from-bangalore',
  'puri-jagannath': 'puri-jagannath-konark-tour-package-from-bangalore',
  'kamakhya': 'kamakhya-temple-tour-package-from-bangalore',
  'kamakhya-meghalaya': 'kamakhya-with-meghalaya-tour-package-from-bangalore',
  'indore-ujjain': 'indore-ujjain-omkareshwar-tour-package-from-bangalore',
  'vaishnodevi': 'vaishnodevi-golden-temple-tour-package-from-bangalore',
  'baidyanath': 'baidyanath-dham-tour-package-from-bangalore',
  'rameshwaram': 'rameshwaram-madurai-kanyakumari-tour-package-from-bangalore',
  'gujarat': 'grand-gujarat-somnath-dwarka-tour-package-from-bangalore',
  'nepal': 'nepal-muktinath-pashupatinath-tour-package-from-bangalore',
  'panch-bootha-balaji-bus-tour': 'panch-bootha-yatra-tirumala-balaji-bus-tour-from-bangalore',
  'shirdi-saptashrungi-kolhapur-bus-tour': 'shirdi-saptha-shrungi-kolhapur-bus-tour-from-bangalore',
  'south-india-yatra-bus-tour': 'south-india-yatra-bus-tour-from-bangalore',
  'kashmir': 'kashmir-tour-package-from-bangalore',
  'kerala': 'kerala-tour-package-from-bangalore',
  'leh-ladakh': 'leh-ladakh-tour-package-from-bangalore',
  'rajasthan': 'rajasthan-tour-package-from-bangalore',
  'himachal': 'himachal-pradesh-tour-package-from-bangalore',
  'goa': 'goa-beach-tour-package-from-bangalore',
  'andaman': 'andaman-islands-tour-package-from-bangalore',
  'golden-triangle': 'golden-triangle-delhi-agra-jaipur-tour-package-from-bangalore',
  'thailand': 'thailand-tour-package-from-bangalore',
  'thailand-regular': 'thailand-tour-package-from-bangalore',
  'singapore': 'singapore-malaysia-tour-package-from-bangalore',
  'singapore-malaysia': 'singapore-malaysia-tour-package-from-bangalore',
  'malaysia': 'malaysia-tour-package-from-bangalore',
  'malaysia-regular': 'malaysia-tour-package-from-bangalore',
  'maldives': 'maldives-tour-package-from-bangalore',
  'bhutan': 'bhutan-tour-package-from-bangalore',
  'sri-lanka': 'sri-lanka-tour-package-from-bangalore',
  'bali': 'bali-tour-package-from-bangalore',
  'dubai': 'dubai-tour-package-from-bangalore',
  'europe': 'europe-tour-package-from-bangalore'
};

// Shared Navigation for Crawlable SSR Snapshot
function renderSharedNav() {
  return `
    <header style="background:#ffffff;border-bottom:1px solid #e5e7eb;padding:12px 20px;">
      <div style="max-width:1200px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <a href="/" style="display:flex;align-items:center;gap:10px;text-decoration:none;color:#114088;font-weight:800;font-size:1.25rem;">
          <img src="/sai-samarth-tours-logo.webp" alt="Sai Samarth Tours Bangalore Logo" width="44" height="44" style="border-radius:8px;" />
          <span>Sai Samarth Tours</span>
        </a>
        <nav aria-label="Main Navigation" style="display:flex;flex-wrap:wrap;gap:14px;font-size:0.875rem;font-weight:600;">
          <a href="/tour-packages" style="color:#114088;text-decoration:none;">All Tour Packages</a>
          <a href="/pilgrimage-tour-packages" style="color:#114088;text-decoration:none;">Pilgrimage Tours</a>
          <a href="/shirdi-tour-packages" style="color:#114088;text-decoration:none;">Shirdi Packages</a>
          <a href="/domestic-tour-packages" style="color:#114088;text-decoration:none;">Domestic Tours</a>
          <a href="/international-tour-packages" style="color:#114088;text-decoration:none;">International Tours</a>
          <a href="/senior-citizen-tour-packages" style="color:#114088;text-decoration:none;">Senior Citizen Packages</a>
          <a href="/about" style="color:#4b5563;text-decoration:none;">About Us</a>
          <a href="/contact" style="color:#4b5563;text-decoration:none;">Contact</a>
          <a href="/blog" style="color:#4b5563;text-decoration:none;">Travel Blog</a>
        </nav>
      </div>
    </header>
  `;
}

// Shared Footer for Crawlable SSR Snapshot
function renderSharedFooter() {
  return `
    <footer style="background:#114088;color:#ffffff;padding:30px 20px;border-top:3px solid #EA580C;font-size:0.875rem;">
      <div style="max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;">
        <div>
          <h3 style="font-size:1.05rem;font-weight:800;margin-top:0;margin-bottom:12px;color:#EA580C;">Sai Samarth Tours</h3>
          <p style="color:#d1d5db;line-height:1.5;margin-bottom:10px;">Bangalore's trusted pilgrimage and holiday tour operator based in Yelahanka New Town. Over 20,000+ happy travelers since 2013.</p>
          <p style="color:#d1d5db;line-height:1.5;margin:0;"><strong>Office:</strong> No. 2238, 2nd Floor, 16th 'B' Cross, Yelahanka New Town, Bengaluru, 560064</p>
          <p style="color:#d1d5db;line-height:1.5;margin:4px 0 0 0;"><strong>Phone:</strong> <a href="tel:+919187711649" style="color:#ffffff;text-decoration:underline;">+91 91877 11649</a></p>
        </div>
        <div>
          <h3 style="font-size:1.05rem;font-weight:800;margin-top:0;margin-bottom:12px;color:#EA580C;">Tour Categories</h3>
          <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;">
            <li><a href="/tour-packages" style="color:#d1d5db;text-decoration:none;">All Tour Packages from Bangalore</a></li>
            <li><a href="/pilgrimage-tour-packages" style="color:#d1d5db;text-decoration:none;">Pilgrimage Tour Packages</a></li>
            <li><a href="/shirdi-tour-packages" style="color:#d1d5db;text-decoration:none;">Shirdi Tour Packages</a></li>
            <li><a href="/domestic-tour-packages" style="color:#d1d5db;text-decoration:none;">Domestic Tour Packages</a></li>
            <li><a href="/international-tour-packages" style="color:#d1d5db;text-decoration:none;">International Tour Packages</a></li>
            <li><a href="/senior-citizen-tour-packages" style="color:#d1d5db;text-decoration:none;">Senior Citizen Tour Packages</a></li>
          </ul>
        </div>
        <div>
          <h3 style="font-size:1.05rem;font-weight:800;margin-top:0;margin-bottom:12px;color:#EA580C;">Popular Destinations</h3>
          <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;">
            <li><a href="/destinations/shirdi" style="color:#d1d5db;text-decoration:none;">Shirdi Tour Packages</a></li>
            <li><a href="/destinations/puri-jagannath" style="color:#d1d5db;text-decoration:none;">Puri Jagannath Packages</a></li>
            <li><a href="/destinations/kamakhya" style="color:#d1d5db;text-decoration:none;">Kamakhya Meghalaya Packages</a></li>
            <li><a href="/destinations/indore-ujjain" style="color:#d1d5db;text-decoration:none;">Indore Ujjain Packages</a></li>
            <li><a href="/destinations/kashi" style="color:#d1d5db;text-decoration:none;">Kashi Ayodhya Packages</a></li>
            <li><a href="/destinations/jyotirlinga" style="color:#d1d5db;text-decoration:none;">Jyotirlinga Tour Packages</a></li>
            <li><a href="/destinations/chardham" style="color:#d1d5db;text-decoration:none;">Char Dham Yatra Packages</a></li>
            <li><a href="/destinations/kashmir" style="color:#d1d5db;text-decoration:none;">Kashmir Tour Packages</a></li>
            <li><a href="/destinations/kerala" style="color:#d1d5db;text-decoration:none;">Kerala Tour Packages</a></li>
          </ul>
        </div>
        <div>
          <h3 style="font-size:1.05rem;font-weight:800;margin-top:0;margin-bottom:12px;color:#EA580C;">Company Links</h3>
          <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;">
            <li><a href="/about" style="color:#d1d5db;text-decoration:none;">About Sai Samarth Tours</a></li>
            <li><a href="/contact" style="color:#d1d5db;text-decoration:none;">Contact & Location</a></li>
            <li><a href="/blog" style="color:#d1d5db;text-decoration:none;">Travel Blog & Guides</a></li>
            <li><a href="/faq" style="color:#d1d5db;text-decoration:none;">Frequently Asked Questions</a></li>
            <li><a href="/cancellation-policy" style="color:#d1d5db;text-decoration:none;">Cancellation Policy</a></li>
            <li><a href="/sitemap.xml" style="color:#d1d5db;text-decoration:none;">XML Sitemap</a></li>
          </ul>
        </div>
      </div>
      <div style="max-width:1200px;margin:24px auto 0 auto;padding-top:16px;border-top:1px solid rgba(255,255,255,0.15);text-align:center;color:#9ca3af;font-size:0.75rem;">
        &copy; 2026 Sai Samarth Tours. All Rights Reserved. Bangalore's Preferred Tour Operator.
      </div>
    </footer>
  `;
}

function buildPackageBody({ title, desc, price, slug }) {
  return `
    <div id="seo-static-snapshot" style="min-height:100vh;display:flex;flex-direction:column;background:#FBF9F5;color:#1C1C1C;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
      ${renderSharedNav()}
      <main style="max-width:1200px;margin:0 auto;padding:30px 20px;flex:1;">
        <nav aria-label="Breadcrumb" style="margin-bottom:16px;font-size:0.875rem;color:#6b7280;">
          <a href="/" style="color:#114088;text-decoration:none;">Home</a> &gt; 
          <a href="/tour-packages" style="color:#114088;text-decoration:none;">Tour Packages from Bangalore</a> &gt; 
          <span style="color:#374151;">${title}</span>
        </nav>
        <article>
          <span style="display:inline-block;background:#114088;color:#ffffff;padding:4px 12px;border-radius:9999px;font-size:0.75rem;font-weight:700;letter-spacing:0.05em;margin-bottom:12px;text-transform:uppercase;">
            Bangalore Departure Package
          </span>
          <h1 style="font-size:2.25rem;line-height:1.2;font-weight:900;color:#114088;margin:0 0 16px 0;">
            ${title.includes('from Bangalore') ? title : `${title} from Bangalore`}
          </h1>
          <p style="font-size:1.1rem;color:#374151;margin-bottom:24px;line-height:1.6;">
            ${desc}
          </p>
          <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;padding:24px;margin-bottom:24px;">
            <h2 style="font-size:1.35rem;font-weight:800;color:#114088;margin-top:0;margin-bottom:12px;">Tour Package Highlights &amp; Inclusions</h2>
            <ul style="color:#374151;line-height:1.8;padding-left:20px;margin-bottom:16px;">
              <li><strong>Starting Price:</strong> ${price}</li>
              <li><strong>Flights:</strong> Direct or connecting return flights from Kempegowda International Airport (BLR) Bangalore.</li>
              <li><strong>Accommodation:</strong> Verified 3-star AC deluxe hotels with twin/double sharing.</li>
              <li><strong>Meals:</strong> Daily pure vegetarian meals prepared according to South &amp; North Indian preferences.</li>
              <li><strong>Transport:</strong> Dedicated private AC vehicle for all airport transfers and temple/destination sightseeing.</li>
              <li><strong>Assistance:</strong> Tour manager assistance, priority darshan guidance, and dedicated support for senior citizens.</li>
            </ul>
            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px;">
              <a href="/contact" style="background:#EA580C;color:#ffffff;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:700;">Enquire for this Package &rarr;</a>
              <a href="tel:+919187711649" style="background:#059669;color:#ffffff;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:700;">Call +91 91877 11649</a>
            </div>
          </div>
          <div style="margin-bottom:24px;">
            <h2 style="font-size:1.35rem;font-weight:800;color:#114088;margin-bottom:12px;">Related Tour Packages from Bangalore</h2>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <a href="/shirdi-tour-packages" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Shirdi Packages</a>
              <a href="/pilgrimage-tour-packages" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Pilgrimage Tours</a>
              <a href="/domestic-tour-packages" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Domestic Tours</a>
              <a href="/international-tour-packages" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">International Tours</a>
              <a href="/senior-citizen-tour-packages" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Senior Citizen Tours</a>
            </div>
          </div>
        </article>
      </main>
      ${renderSharedFooter()}
    </div>
  `;
}

// Helper to replace meta tags and inject crawlable HTML in template
function generateHtml({ title, description, keywords = '', url, image, type = 'website', bodyContent = null, jsonLd = null }) {
  const absoluteImage = image.startsWith('http') ? image : `https://saisamarthtours.com${image.startsWith('/') ? '' : '/'}${image}`;
  const absoluteUrl = url.startsWith('http') ? url : `https://saisamarthtours.com${url.startsWith('/') ? '' : '/'}${url}`;

  let html = templateHtml;

  // Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${title}</title>`);

  // Replace Description
  html = html.replace(/<meta name="description" content=".*?" \/>/i, `<meta name="description" content="${description}" />`);

  // Replace Keywords
  if (keywords) {
    html = html.replace(/<meta name="keywords" content=".*?" \/>/i, `<meta name="keywords" content="${keywords}" />`);
  }

  // Replace Canonical
  html = html.replace(/<link rel="canonical" href=".*?" \/>/i, `<link rel="canonical" href="${absoluteUrl}" />`);

  // Replace Open Graph
  html = html.replace(/<meta property="og:title" content=".*?" \/>/i, `<meta property="og:title" content="${title}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/i, `<meta property="og:description" content="${description}" />`);
  html = html.replace(/<meta property="og:url" content=".*?" \/>/i, `<meta property="og:url" content="${absoluteUrl}" />`);
  html = html.replace(/<meta property="og:type" content=".*?" \/>/i, `<meta property="og:type" content="${type}" />`);
  html = html.replace(/<meta property="og:image" content=".*?" \/>/i, `<meta property="og:image" content="${absoluteImage}" />`);
  html = html.replace(/<meta property="og:image:secure_url" content=".*?" \/>/i, `<meta property="og:image:secure_url" content="${absoluteImage}" />`);

  // Replace Twitter
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/i, `<meta name="twitter:title" content="${title}" />`);
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/i, `<meta name="twitter:description" content="${description}" />`);
  html = html.replace(/<meta name="twitter:image" content=".*?" \/>/i, `<meta name="twitter:image" content="${absoluteImage}" />`);

  // Replace Homepage LCP Preload with Page-Specific LCP Image Preload for Core Web Vitals
  const isHomePage = url === '/' || url === 'https://saisamarthtours.com/' || url === 'https://saisamarthtours.com';
  if (!isHomePage && image) {
    const pagePreloadTag = `<!-- Priority Preload for Page LCP Image -->\n    <link rel="preload" as="image" href="${absoluteImage}" fetchpriority="high" />`;
    html = html.replace(/<!-- Priority Preload for LCP Hero Banner -->[\s\S]*?<link rel="preload" as="image"[^>]*shirdi-tour-hero-banner-mobile\.webp[^>]*\/>/i, pagePreloadTag);
  }

  // Inject page-specific JSON-LD into head before </head>
  if (jsonLd) {
    const jsonLdString = `    <script type="application/ld+json" id="dynamic-page-jsonld">\n${JSON.stringify(jsonLd, null, 2)}\n    </script>\n  </head>`;
    html = html.replace(/<\/head>/i, jsonLdString);
  }

  // Inject crawlable body inside noscript so visitors with JavaScript never see raw HTML flash on refresh/load
  if (bodyContent) {
    html = html.replace(/<div id="root">[\s\S]*?<\/body>/i, `<div id="root"></div>\n    <noscript>\n${bodyContent}\n    </noscript>\n  </body>`);
  }

  return html;
}

function writePage(subPath, html) {
  // 1. Write directory index.html for trailing slash requests (/subPath/)
  const dir = path.join(distDir, subPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');

  // 2. Write direct .html file for non-trailing slash requests (/subPath)
  // This allows Nginx try_files $uri $uri.html to serve 200 OK directly without 301 directory redirect
  const directFilePath = path.join(distDir, `${subPath}.html`);
  const parentDir = path.dirname(directFilePath);
  if (!fs.existsSync(parentDir)) {
    fs.mkdirSync(parentDir, { recursive: true });
  }
  fs.writeFileSync(directFilePath, html, 'utf8');
}

function generateRedirectHtml(targetUrl) {
  const absoluteUrl = targetUrl.startsWith('http') ? targetUrl : `https://saisamarthtours.com${targetUrl.startsWith('/') ? '' : '/'}${targetUrl}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="refresh" content="0; url=${absoluteUrl}">
  <link rel="canonical" href="${absoluteUrl}">
  <title>Redirecting to Sai Samarth Tours...</title>
</head>
<body>
  <p>Redirecting to <a href="${absoluteUrl}">${absoluteUrl}</a>...</p>
</body>
</html>`;
}

// 1. Prerender Packages
const packagesFile = fs.readFileSync(path.join(rootDir, 'src/data/packages.ts'), 'utf8');
const packageBlocks = packagesFile.split(/\n\s*\{\s*\n\s*id:\s*['"]/g).slice(1);

console.log(`Prerendering ${packageBlocks.length} package Open Graph pages with crawlable HTML...`);

packageBlocks.forEach((block) => {
  const idMatch = block.match(/^([a-zA-Z0-9_-]+)['"]/);
  if (!idMatch) return;
  const id = idMatch[1];

  const seoH1Match = block.match(/seoH1:\s*['"`](.*?)['"`],/);
  const titleMatch = block.match(/title:\s*['"`](.*?)['"`],/);
  const title = (seoH1Match ? seoH1Match[1] : (titleMatch ? titleMatch[1] : id));

  const descMatch = block.match(/description:\s*['"`]([\s\S]*?)['"`],/);
  const desc = descMatch ? descMatch[1].trim() : `Book ${title} tour package from Bangalore with flights and hotels.`;

  const priceMatch = block.match(/price:\s*['"`](.*?)['"`],/);
  const price = priceMatch ? priceMatch[1] : '';

  const imgMatch = block.match(/image:\s*['"`](.*?)['"`],/);
  const image = imgMatch ? imgMatch[1] : '/shirdi-tour-hero-banner-desktop.webp';

  const slug = packageSlugsMap[id] || `${id}-tour-package-from-bangalore`;
  const seo = getSEOForPackage(slug) || getSEOForPackage(id);

  const metaTitle = seo ? seo.title : (title.includes('from Bangalore') 
    ? `${title} | Sai Samarth Tours` 
    : `${title} from Bangalore | Sai Samarth Tours`);
  const metaDesc = seo ? seo.description : `Book ${title}. Includes return flights, verified 3-star AC hotel, pure veg meals & VIP darshan. Price: ${price}.`.slice(0, 155);

  const keywords = seo 
    ? [seo.primaryKeyword, ...seo.secondaryKeywords].join(', ')
    : `${title}, ${title} from Bangalore, tour packages from Bangalore`;

  const bodyContent = buildPackageBody({ title, desc, price, slug });

  const numPrice = parseInt(price.replace(/[^0-9]/g, ''), 10) || 18999;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      'name': title,
      'description': desc,
      'touristType': ['Pilgrims', 'Families', 'Senior Citizens'],
      'offers': {
        '@type': 'Offer',
        'price': numPrice,
        'priceCurrency': 'INR',
        'availability': 'https://schema.org/InStock',
        'validFrom': '2026-01-01',
        'url': `https://saisamarthtours.com/package/${slug}`
      },
      'provider': {
        '@type': 'TravelAgency',
        'name': 'Sai Samarth Tours',
        'telephone': '+919187711649',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'Bengaluru',
          'addressRegion': 'Karnataka',
          'postalCode': '560064',
          'streetAddress': 'No. 2238, Second Floor, 16th ‘B’ Cross, Yelahanka New Town'
        }
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://saisamarthtours.com/' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Tour Packages from Bangalore', 'item': 'https://saisamarthtours.com/tour-packages' },
        { '@type': 'ListItem', 'position': 3, 'name': title, 'item': `https://saisamarthtours.com/package/${slug}` }
      ]
    }
  ];

  const html = generateHtml({
    title: metaTitle,
    description: metaDesc,
    keywords,
    url: `/package/${slug}`,
    image,
    type: 'product',
    bodyContent,
    jsonLd
  });

  // Write canonical page to slug path; if short id is different, write clean redirect
  writePage(`package/${slug}`, html);
  if (id !== slug) {
    writePage(`package/${id}`, generateRedirectHtml(`/package/${slug}`));
  }
});

// 2. Prerender Destination Hubs
const destinations = [
  {
    slug: 'shirdi',
    name: 'Shirdi',
    title: 'Shirdi Tour Packages from Bangalore | VIP Darshan Flights | Sai Samarth Tours',
    desc: 'Book direct flight Shirdi tour packages from Bangalore. Includes VIP Darshan at Sai Baba Samadhi Mandir, Kakad Aarti, 3-star AC hotels, pure veg meals, and senior citizen assistance.',
    image: '/shirdi-tour-hero-banner-desktop.webp'
  },
  {
    slug: 'kamakhya',
    name: 'Kamakhya & Meghalaya',
    title: 'Kamakhya Tour Package from Bangalore | Meghalaya & Shillong Yatra | Sai Samarth Tours',
    desc: 'Book Kamakhya Temple and Meghalaya tour packages from Bangalore with flights. VIP Maa Kamakhya Darshan, Shillong, Cherrapunji waterfalls, Dawki Umngot river & 3-star stays.',
    image: '/kamakhya-with-meghalaya-tour-package-from-bangalore.webp'
  },
  {
    slug: 'kashi',
    name: 'Kashi',
    title: 'Kashi Ayodhya Tour Packages from Bangalore | Flights & VIP Darshan | Sai Samarth Tours',
    desc: 'Complete Kashi, Ayodhya, Prayagraj & Bodh Gaya tour packages from Bangalore. Includes return flights, special Kashi Vishwanath Darshan, Ganga Aarti boat ride, 3-star hotels & pure veg meals.',
    image: '/pilgrimage-tours-hero-banner-desktop.webp'
  },
  {
    slug: 'kashmir',
    name: 'Kashmir',
    title: 'Kashmir Tour Packages from Bangalore | Flights, Houseboat & Gulmarg | Sai Samarth Tours',
    desc: 'Experience paradise on earth with our Kashmir holiday packages from Bangalore. Includes return flights, luxury Dal Lake houseboat, Gulmarg gondola, Pahalgam valley & private AC transport.',
    image: '/domestic-tours-hero-banner-desktop.webp'
  },
  {
    slug: 'kerala',
    name: 'Kerala',
    title: 'Kerala Tour Packages from Bangalore | Munnar, Alleppey & Thekkady | Sai Samarth Tours',
    desc: 'Book all-inclusive Kerala holiday packages from Bangalore. Explore Munnar tea plantations, Thekkady spice gardens, Alleppey backwater houseboats & Kochi heritage with private vehicle.',
    image: '/kerala-tour-package-from-bangalore.webp'
  },
  {
    slug: 'ayodhya',
    name: 'Ayodhya',
    title: 'Ayodhya Ram Mandir Tour Packages from Bangalore | Sai Samarth Tours',
    desc: 'Direct flight yatra packages from Bangalore to Ayodhya Ram Janmabhoomi Mandir. Includes VIP Darshan, Hanuman Garhi, Sarayu Aarti, 3-star AC hotels & pure vegetarian meals.',
    image: '/kashi-ayodhya-tour-package-from-bangalore-1.webp'
  },
  {
    slug: 'jyotirlinga',
    name: 'Jyotirlinga',
    title: 'Jyotirlinga Tour Packages from Bangalore | 2, 3 & 5 Jyotirlinga Yatras | Sai Samarth Tours',
    desc: 'Sacred Jyotirlinga tour packages from Bangalore with flights. Visit Trimbakeshwar, Bhimashankar, Grishneshwar, Mahakaleshwar, Omkareshwar, Somnath, Baidyanath & Rameshwaram.',
    image: '/shirdi-with-3-jyotirlinga-tour-package-from-bangalore-1.webp'
  },
  {
    slug: 'rameshwaram',
    name: 'Rameshwaram',
    title: 'Rameshwaram Tour Package from Bangalore | Madurai & Kanyakumari | Sai Samarth Tours',
    desc: 'All-inclusive Rameshwaram tour package from Bangalore with flights. Covers Ramanathaswamy Temple, 22 Holy Theerthams, Madurai Meenakshi Amman & Kanyakumari sunrise.',
    image: '/rameshwaram-madurai-kanyakumari-tour-package-from-bangalore-1.webp'
  },
  {
    slug: 'chardham',
    name: 'Char Dham Yatra',
    title: 'Char Dham Yatra from Bangalore | Kedarnath & Badrinath Flight Tour | Sai Samarth Tours',
    desc: 'Complete Char Dham Yatra from Bangalore with flights to Dehradun. Covers Yamunotri, Gangotri, Kedarnath & Badrinath with helicopter shuttle, VIP darshan, 3-star hotels & pure veg meals.',
    image: '/chardham-yatra-tour-package-from-bangalore.webp'
  },
  {
    slug: 'tirupati',
    name: 'Tirupati Balaji',
    title: 'Tirupati Tour Package from Bangalore | VIP Special Entry Darshan | Sai Samarth Tours',
    desc: 'Book 1-day or 2-day Tirupati tour package from Bangalore with confirmed ₹300 Special Entry VIP Darshan at Lord Venkateswara Swamy Temple Tirumala, Padmavathi Temple & AC transport.',
    image: '/tirupati-balaji-tour-package-from-bangalore.webp'
  },
  {
    slug: 'goa',
    name: 'Goa',
    title: 'Goa Tour Package from Bangalore | Beach Holidays & Resorts | Sai Samarth Tours',
    desc: 'All-inclusive Goa tour packages from Bangalore with direct flights. Luxury 4-star beach resort stays, North & South Goa sightseeing, cruise dinner & airport transfers.',
    image: '/goa-beach-tour-package-from-bangalore.webp'
  },
  {
    slug: 'rajasthan',
    name: 'Rajasthan',
    title: 'Rajasthan Tour Package from Bangalore | Royal Forts & Palaces | Sai Samarth Tours',
    desc: 'Grand Rajasthan tour packages from Bangalore. Explore Jaipur Pink City, Jodhpur Blue City, Udaipur Lake Palace & Jaisalmer Thar desert safari with flights and hotels.',
    image: '/rajasthan-tour-package-from-bangalore.webp'
  },
  {
    slug: 'ladakh',
    name: 'Leh Ladakh',
    title: 'Ladakh Tour Package from Bangalore | Pangong Lake & Khardung La | Sai Samarth Tours',
    desc: 'Breathtaking Leh Ladakh tour packages from Bangalore with flights. Explore Pangong Tso Lake, Nubra Valley, Khardung La pass & ancient Buddhist monasteries.',
    image: '/leh-ladakh-tour-package-from-bangalore.webp'
  },
  {
    slug: 'andaman',
    name: 'Andaman Islands',
    title: 'Andaman Tour Package from Bangalore | Havelock Island & Scuba | Sai Samarth Tours',
    desc: 'Exotic Andaman tour packages from Bangalore with direct flights. Radhanagar Beach in Havelock, Neil Island coral reefs, Cellular Jail light show & cruise transfers.',
    image: '/andaman-islands-tour-package-from-bangalore.webp'
  },
  {
    slug: 'thailand',
    name: 'Thailand',
    title: 'Thailand Tour Package from Bangalore | Bangkok & Pattaya | Sai Samarth Tours',
    desc: 'All-inclusive Thailand tour packages from Bangalore with flights. Explore Coral Island speedboat tour, Alcazar show, Bangkok temple tour, Safari World & Indian meals.',
    image: '/thailand-tour-package-from-bangalore.webp'
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    title: 'Dubai Tour Package from Bangalore | Burj Khalifa & Desert Safari | Sai Samarth Tours',
    desc: 'Luxury Dubai tour packages from Bangalore. Includes direct flights, Burj Khalifa 124th floor, Desert Safari with BBQ dinner, Marina Dhow cruise & Dubai Mall.',
    image: '/dubai-tour-package-from-bangalore.webp'
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    title: 'Malaysia Tour Package from Bangalore | Kuala Lumpur & Genting | Sai Samarth Tours',
    desc: 'All-inclusive Malaysia tour packages from Bangalore. Visit Petronas Twin Towers, Genting Highlands cable car, Batu Caves temple & Sunway Lagoon with flights.',
    image: '/malaysia-tour-package-from-bangalore.webp'
  },
  {
    slug: 'maldives',
    name: 'Maldives',
    title: 'Maldives Tour Package from Bangalore | Luxury Water Villa Resorts | Sai Samarth Tours',
    desc: 'Direct flight Maldives holiday packages from Bangalore. Stay in luxury overwater villas, private speedboat transfers, all-inclusive dining & coral reef excursions.',
    image: '/maldives-tour-package-from-bangalore.webp'
  },
  {
    slug: 'ujjain',
    name: 'Ujjain',
    title: 'Ujjain Tour Package from Bangalore | Mahakaleshwar Bhasma Aarti | Sai Samarth Tours',
    desc: 'Book Ujjain Mahakaleshwar tour package from Bangalore with flights. Confirmed 4:00 AM Bhasma Aarti guidance, Mahakal Lok Corridor, Harsiddhi Mata, Kaal Bhairav & 3-star AC hotels.',
    image: '/indore-ujjain-omkareshwar-tour-package-from-bangalore-1.webp'
  },
  {
    slug: 'omkareshwar',
    name: 'Omkareshwar',
    title: 'Omkareshwar Tour Package from Bangalore | Narmada River Yatra | Sai Samarth Tours',
    desc: 'All-inclusive Omkareshwar Jyotirlinga tour package from Bangalore. Covers Omkareshwar Island, Mamleshwar Jyotirlinga, Narmada holy boat ride & 3-star AC hotels.',
    image: '/places-to-visit-in-omkareshwar-jyotirlinga-temple-attractions-guide-hero.webp'
  },
  {
    slug: 'puri',
    name: 'Puri',
    title: 'Puri Tour Package from Bangalore | Sri Jagannath Temple Darshan | Sai Samarth Tours',
    desc: 'Curated Puri tour packages from Bangalore with return flights to Bhubaneswar. Special Jagannath Temple Darshan, Golden Beach, Anandabazar Mahaprasad & 3-star AC beach hotels.',
    image: '/puri-jagannath-konark-tour-package-from-bangalore-1.webp'
  },
  {
    slug: 'konark',
    name: 'Konark',
    title: 'Konark Tour Package from Bangalore | Sun Temple & Chandrabhaga | Sai Samarth Tours',
    desc: 'All-inclusive Konark tour packages from Bangalore. Explore UNESCO World Heritage Konark Sun Temple chariot, Chandrabhaga Beach, Marine Drive & Puri Jagannath Darshan.',
    image: '/puri-jagannath-konark-tour-package-from-bangalore-1.webp'
  },
  {
    slug: 'meghalaya',
    name: 'Meghalaya',
    title: 'Meghalaya Tour Package from Bangalore | Shillong, Cherrapunji & Dawki | Sai Samarth Tours',
    desc: 'Scenic Meghalaya tour packages from Bangalore with flights. Explore Shillong, Cherrapunji Nohkalikai waterfalls, Dawki crystal Umngot river, Mawlynnong & Maa Kamakhya Temple.',
    image: '/kamakhya-with-meghalaya-tour-package-from-bangalore.webp'
  }
];

function buildDestinationBody(dest) {
  return `
    <div id="seo-static-snapshot" style="min-height:100vh;display:flex;flex-direction:column;background:#FBF9F5;color:#1C1C1C;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
      ${renderSharedNav()}
      <main style="max-width:1200px;margin:0 auto;padding:30px 20px;flex:1;">
        <nav aria-label="Breadcrumb" style="margin-bottom:16px;font-size:0.875rem;color:#6b7280;">
          <a href="/" style="color:#114088;text-decoration:none;">Home</a> &gt; 
          <a href="/tour-packages" style="color:#114088;text-decoration:none;">Destinations</a> &gt; 
          <span style="color:#374151;">${dest.name} Tour Packages</span>
        </nav>
        <article>
          <span style="display:inline-block;background:#114088;color:#ffffff;padding:4px 12px;border-radius:9999px;font-size:0.75rem;font-weight:700;letter-spacing:0.05em;margin-bottom:12px;text-transform:uppercase;">
            Bangalore Departure Hub
          </span>
          <h1 style="font-size:2.25rem;line-height:1.2;font-weight:900;color:#114088;margin:0 0 16px 0;">
            ${dest.h1 || `${dest.name} Tour Packages from Bangalore`}
          </h1>
          <p style="font-size:1.1rem;color:#374151;margin-bottom:24px;line-height:1.6;">
            ${dest.desc}
          </p>
          <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;padding:24px;margin-bottom:24px;">
            <h2 style="font-size:1.35rem;font-weight:800;color:#114088;margin-top:0;margin-bottom:12px;">Why Visit ${dest.name} with Sai Samarth Tours Bangalore?</h2>
            <p style="color:#374151;line-height:1.6;margin-bottom:12px;">
              Sai Samarth Tours curates hassle-free holiday and pilgrimage packages from Bangalore to ${dest.name}. Every itinerary includes:
            </p>
            <ul style="color:#374151;line-height:1.8;padding-left:20px;margin-bottom:16px;">
              <li>Convenient flight schedules departing Bangalore Kempegowda Airport (BLR).</li>
              <li>Comfortable stays in verified 3-star and 4-star AC accommodations.</li>
              <li>Dedicated AC vehicle for all transfers and sightseeing.</li>
              <li>Pure vegetarian food tailored to South &amp; North Indian culinary tastes.</li>
              <li>VIP darshan passes and priority sightseeing assistance.</li>
            </ul>
            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px;">
              <a href="/contact" style="background:#EA580C;color:#ffffff;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:700;">Get Instant Quote &rarr;</a>
              <a href="tel:+919187711649" style="background:#059669;color:#ffffff;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:700;">Call Tour Advisor</a>
            </div>
          </div>
          <div style="margin-bottom:24px;">
            <h2 style="font-size:1.35rem;font-weight:800;color:#114088;margin-bottom:12px;">Other Popular Tour Destinations from Bangalore</h2>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <a href="/destinations/shirdi" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Shirdi Packages</a>
              <a href="/destinations/kashi" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Kashi Ayodhya Packages</a>
              <a href="/destinations/kashmir" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Kashmir Packages</a>
              <a href="/destinations/kerala" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Kerala Packages</a>
              <a href="/destinations/thailand" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Thailand Packages</a>
              <a href="/destinations/dubai" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Dubai Packages</a>
            </div>
          </div>
        </article>
      </main>
      ${renderSharedFooter()}
    </div>
  `;
}

function buildPageBody(p) {
  return `
    <div id="seo-static-snapshot" style="min-height:100vh;display:flex;flex-direction:column;background:#FBF9F5;color:#1C1C1C;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
      ${renderSharedNav()}
      <main style="max-width:1200px;margin:0 auto;padding:30px 20px;flex:1;">
        <nav aria-label="Breadcrumb" style="margin-bottom:16px;font-size:0.875rem;color:#6b7280;">
          <a href="/" style="color:#114088;text-decoration:none;">Home</a> &gt; 
          <span style="color:#374151;">${p.title}</span>
        </nav>
        <article>
          <span style="display:inline-block;background:#114088;color:#ffffff;padding:4px 12px;border-radius:9999px;font-size:0.75rem;font-weight:700;letter-spacing:0.05em;margin-bottom:12px;text-transform:uppercase;">
            Bangalore Tour Packages Hub
          </span>
          <h1 style="font-size:2.25rem;line-height:1.2;font-weight:900;color:#114088;margin:0 0 16px 0;">
            ${p.h1 || p.title.split('|')[0].trim()}
          </h1>
          <p style="font-size:1.1rem;color:#374151;margin-bottom:24px;line-height:1.6;">
            ${p.desc}
          </p>
          <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;padding:24px;margin-bottom:24px;">
            <h2 style="font-size:1.35rem;font-weight:800;color:#114088;margin-top:0;margin-bottom:12px;">Package Inclusions &amp; Services</h2>
            <p style="color:#374151;line-height:1.6;margin-bottom:12px;">
              Sai Samarth Tours is dedicated to providing superior travel experiences departing from Bangalore Kempegowda International Airport.
            </p>
            <ul style="color:#374151;line-height:1.8;padding-left:20px;margin-bottom:16px;">
              <li>Return flight tickets departing Bangalore (BLR).</li>
              <li>Confirmed VIP darshan entry and sightseeing passes.</li>
              <li>Comfortable 3-star AC hotel accommodations.</li>
              <li>Pure vegetarian breakfast, lunch, and dinner.</li>
              <li>Senior citizen assistance and wheelchair coordination upon request.</li>
            </ul>
            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px;">
              <a href="/contact" style="background:#EA580C;color:#ffffff;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:700;">Enquire Now &rarr;</a>
              <a href="tel:+919187711649" style="background:#059669;color:#ffffff;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:700;">Call +91 91877 11649</a>
            </div>
          </div>
          <div style="margin-bottom:24px;">
            <h2 style="font-size:1.35rem;font-weight:800;color:#114088;margin-bottom:12px;">Browse Other Tour Categories</h2>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <a href="/tour-packages" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">All Tour Packages</a>
              <a href="/pilgrimage-tour-packages" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Pilgrimage Tours</a>
              <a href="/shirdi-tour-packages" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Shirdi Packages</a>
              <a href="/domestic-tour-packages" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Domestic Packages</a>
              <a href="/international-tour-packages" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">International Packages</a>
              <a href="/senior-citizen-tour-packages" style="background:#ffffff;border:1px solid #d1d5db;padding:8px 14px;border-radius:8px;color:#114088;text-decoration:none;font-weight:600;">Senior Citizen Tours</a>
            </div>
          </div>
        </article>
      </main>
      ${renderSharedFooter()}
    </div>
  `;
}

destinations.forEach(dest => {
  const bodyContent = buildDestinationBody(dest);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      'name': `${dest.name} Tour Packages from Bangalore`,
      'description': dest.desc,
      'image': dest.image.startsWith('http') ? dest.image : `https://saisamarthtours.com${dest.image.startsWith('/') ? '' : '/'}${dest.image}`,
      'url': `https://saisamarthtours.com/destinations/${dest.slug}`
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://saisamarthtours.com/' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Destinations', 'item': 'https://saisamarthtours.com/tour-packages' },
        { '@type': 'ListItem', 'position': 3, 'name': `${dest.name} Packages`, 'item': `https://saisamarthtours.com/destinations/${dest.slug}` }
      ]
    }
  ];
  const seo = getSEOForRoute(`/destinations/${dest.slug}`) || DESTINATION_PAGES_SEO[dest.slug];
  const destTitle = seo ? seo.title : dest.title;
  const destDesc = seo ? seo.description : dest.desc.slice(0, 155);
  const destKeywords = seo ? [seo.primaryKeyword, ...seo.secondaryKeywords].join(', ') : `${dest.name} tour packages from Bangalore, ${dest.name} packages, pilgrimage tour packages`;

  const html = generateHtml({
    title: destTitle,
    description: destDesc,
    keywords: destKeywords,
    url: `/destinations/${dest.slug}`,
    image: dest.image,
    type: 'website',
    bodyContent,
    jsonLd
  });
  writePage(`destinations/${dest.slug}`, html);
});

// 3. Prerender Core & Category Pages
const pages = [
  {
    path: 'tour-packages',
    title: 'Tour Packages from Bangalore | Pilgrimage & Holiday Yatras | Sai Samarth Tours',
    desc: 'Browse 30+ all-inclusive tour packages from Bangalore. Curated Shirdi flight yatras, Kashi Ayodhya, Jyotirlingas, Kashmir, Kerala, and international vacations with 3-star AC hotels & pure veg meals.',
    image: '/shirdi-tour-hero-banner-desktop.webp'
  },
  {
    path: 'pilgrimage-tour-packages',
    title: 'Pilgrimage Tour Packages from Bangalore | Sai Samarth Tours',
    desc: 'Book all-inclusive sacred pilgrimage yatra packages from Bangalore to Kashi, Ayodhya, Puri Jagannath, Vaishno Devi, Kamakhya & Jyotirlingas. Includes flights, VIP darshan & 3-star AC hotels.',
    image: '/pilgrimage-packages-category-card.webp'
  },
  {
    path: 'bus-packages',
    title: 'Bus Tour Packages from Bangalore | Panch Bootha Yatra & Tirumala Balaji | Sai Samarth Tours',
    desc: 'Book all-inclusive Deluxe A/C Pushback Bus tour packages from Bangalore. Flagship Panch Bootha Yatra & Tirumala Balaji 2N/3D for ₹16,999/- with Tour Manager, 3-Star AC hotels & all pure veg meals.',
    image: '/panch-bootha-bus-yatra-1.webp'
  },
  {
    path: 'bus-tour-packages',
    title: 'Deluxe Bus Tour Packages from Bangalore | Pushback AC Coaches | Sai Samarth Tours',
    desc: 'Handcrafted luxury bus pilgrimages and family yatras departing from Bangalore. Paced for senior citizens with tour manager on board, all meals & 3-star stays.',
    image: '/panch-bootha-bus-yatra-1.webp'
  },
  {
    path: 'shirdi-tour-packages',
    title: 'Bangalore to Shirdi Tour Packages | Flights & VIP Darshan | Sai Samarth Tours',
    desc: 'Book direct flights from Bangalore to Shirdi with confirmed VIP Darshan, Kakad Aarti assistance, 3-star hotel stay, and pure vegetarian meals.',
    image: '/shirdi-packages-category-card.webp'
  },
  {
    path: 'domestic-tour-packages',
    title: 'Domestic Holiday Packages from Bangalore | Sai Samarth Tours',
    desc: 'Explore incredible India with curated domestic tour packages from Bangalore covering Kashmir, Kerala, Ladakh, Rajasthan, Himachal, Goa, and Andaman with flights and AC vehicles.',
    image: '/domestic-packages-category-card.webp'
  },
  {
    path: 'international-tour-packages',
    title: 'International Tour Packages from Bangalore | Sai Samarth Tours',
    desc: 'Discover world destinations with international tour packages from Bangalore. Complete visa guidance, direct flights, 4-star stays, and Indian meals for Thailand, Malaysia, Singapore, Bali, Dubai.',
    image: '/international-packages-category-card.webp'
  },
  {
    path: 'senior-citizen-tour-packages',
    title: 'Senior Citizen Tour Packages from Bangalore | Safe & Assisted Pilgrimages | Sai Samarth Tours',
    desc: 'Assisted senior citizen tour packages from Bangalore. Comfortable pilgrimage tours to Shirdi, Kashi, Tirupati, Char Dham & Rameshwaram with wheelchair assistance, pure veg meals, 3-star AC hotels & tour managers.',
    image: '/shirdi-tour-hero-banner-desktop.webp'
  },
  {
    path: 'family-tour-packages-from-bangalore',
    title: 'Family Tour Packages from Bangalore | Domestic & International Holidays | Sai Samarth Tours',
    desc: 'Book best family tour packages from Bangalore with flights. Handcrafted vacations to Kashmir, Kerala, Goa, Andaman, Thailand, Dubai & Bali with kid-friendly activities, deluxe hotels & private AC vehicles.',
    image: '/domestic-tours-hero-banner-desktop.webp'
  },
  {
    path: 'group-tour-packages-from-bangalore',
    title: 'Group Tour Packages from Bangalore | Custom Community & Corporate Yatras | Sai Samarth Tours',
    desc: 'All-inclusive group tour packages from Bangalore for extended families, apartment associations, senior citizen forums & corporate offsites. Dedicated luxury AC Volvo coaches, customized meals & bulk discounts.',
    image: '/shirdi-tour-hero-banner-desktop.webp'
  },
  {
    path: 'tour-packages-from-bangalore',
    title: 'All Tour Packages from Bangalore | Flights, Hotels & Meals Included | Sai Samarth Tours',
    desc: 'Complete directory of holiday and pilgrimage tour packages departing directly from Bangalore. Enjoy verified 3-star AC hotels, pure veg food & professional tour guides.',
    image: '/shirdi-tour-hero-banner-desktop.webp'
  },
  {
    path: 'pilgrimage-tours-from-bangalore',
    title: 'Pilgrimage Tours Departing from Bangalore | Guided Spiritual Yatras | Sai Samarth Tours',
    desc: 'Embark on sacred spiritual yatras departing from Bangalore. Handcrafted temple itineraries with confirmed VIP darshan, senior citizen care, and round-trip flights.',
    image: '/pilgrimage-packages-category-card.webp'
  },
  {
    path: 'shirdi-tour-packages-from-bangalore',
    title: 'Shirdi Tour Packages from Bangalore | Flights, VIP Darshan & 3-Star Hotels | Sai Samarth Tours',
    desc: 'Book direct flight Shirdi tour packages from Bangalore with Sai Samarth Tours. Includes VIP darshan passes, Shani Shingnapur, Trimbakeshwar, Bhimashankar Jyotirlingas, and 3-star AC accommodation.',
    image: '/shirdi-packages-category-card.webp'
  },
  {
    path: 'domestic-tour-packages-from-bangalore',
    title: 'Domestic Tour Packages from Bangalore | Incredible India Holidays | Sai Samarth Tours',
    desc: 'Handcrafted India holiday packages from Bangalore: Kashmir, Kerala backwaters, Leh Ladakh, Rajasthan, Himachal Pradesh & Andaman. Includes flights, deluxe hotels & customized sightseeing.',
    image: '/domestic-packages-category-card.webp'
  },
  {
    path: 'international-tour-packages-from-bangalore',
    title: 'International Tour Packages from Bangalore | World Vacations | Sai Samarth Tours',
    desc: 'Premium international holiday packages from Bangalore: Singapore, Malaysia, Thailand, Bali, Dubai, Sri Lanka, Nepal & Europe. Complete visa assistance, flights, 4-star hotels & meals.',
    image: '/international-packages-category-card.webp'
  },
  {
    path: 'about',
    title: 'About Sai Samarth Tours | Bangalore’s Leading Pilgrimage & Holiday Agency',
    desc: 'Serving over 20,000+ devotees since 2013 with dedicated tour managers, flight tickets, VIP darshan, and verified 3-star accommodations.',
    image: '/about-sai-samarth-tours-agency.webp'
  },
  {
    path: 'contact',
    title: 'Contact Us | Sai Samarth Tours Bangalore Office & Consultation',
    desc: 'Get in touch with Sai Samarth Tours in Yelahanka New Town, Bangalore. Speak with our tour advisors for flight bookings, customized packages, and instant quotes.',
    image: '/sai-samarth-tours-logo.webp'
  },
  {
    path: 'blog',
    title: 'Travel Blog & Pilgrimage Guides | Sai Samarth Tours',
    desc: 'Read authentic travel guides, temple timings, darshan rules, and itinerary tips for Shirdi, Kashi, Ayodhya, Kashmir, and overseas tours from Bangalore.',
    image: '/shirdi-tour-hero-banner-desktop.webp'
  },
  {
    path: 'faq',
    title: 'Frequently Asked Questions (FAQ) | Sai Samarth Tours Bangalore',
    desc: 'Find answers to common questions about Sai Samarth Tours pilgrimage packages, flight bookings, VIP Darshan, meals, and senior citizen assistance from Bangalore.',
    image: '/shirdi-tour-hero-banner-desktop.webp'
  },
  {
    path: 'cancellation-policy',
    title: 'Cancellation & Refund Policy | Sai Samarth Tours Bangalore',
    desc: 'Official cancellation, refund, and tour rescheduling policies for pilgrimage and holiday packages by Sai Samarth Tours Bangalore.',
    image: '/shirdi-tour-hero-banner-desktop.webp'
  },
  {
    path: 'terms-of-use',
    title: 'Terms of Use | Sai Samarth Tours Bangalore',
    desc: 'Official Terms of Use and website booking agreements for Sai Samarth Tours Bangalore.',
    image: '/shirdi-tour-hero-banner-desktop.webp'
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | Sai Samarth Tours Bangalore',
    desc: 'Learn how Sai Samarth Tours protects your personal information, travel bookings, and privacy compliance.',
    image: '/shirdi-tour-hero-banner-desktop.webp'
  },
  {
    path: 'travel-resources',
    title: 'Travel Resources & Pilgrimage Guides | Sai Samarth Tours Bangalore',
    desc: 'Comprehensive travel resources, temple darshan guides, senior citizen travel tips, and destination hubs for Bangalore travelers by Sai Samarth Tours.',
    image: '/pilgrimage-tours-hero-banner-desktop.webp'
  },
  {
    path: 'partners',
    title: 'Official Business Partners & Airlines | Sai Samarth Tours Bangalore',
    desc: 'Verified business partners, scheduled airlines, and hotel networks collaborating with Sai Samarth Tours to deliver seamless pilgrimage and holiday packages.',
    image: '/sai-samarth-tours-logo.webp'
  }
];

pages.forEach(p => {
  const bodyContent = buildPageBody(p);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://saisamarthtours.com/' },
        { '@type': 'ListItem', 'position': 2, 'name': p.title, 'item': `https://saisamarthtours.com/${p.path}` }
      ]
    }
  ];
  const normalizedPath = p.path.startsWith('/') ? p.path : `/${p.path}`;
  const seo = getSEOForRoute(normalizedPath) || CORE_PAGES_SEO[normalizedPath];
  const pageTitle = seo ? seo.title : p.title;
  const pageDesc = seo ? seo.description : p.desc.slice(0, 155);
  const pageKeywords = seo ? [seo.primaryKeyword, ...seo.secondaryKeywords].join(', ') : (p.keywords || 'sai samarth tours, tour packages from bangalore, pilgrimage packages from bangalore');

  const html = generateHtml({
    title: pageTitle,
    description: pageDesc,
    keywords: pageKeywords,
    url: `/${p.path}`,
    image: p.image,
    type: 'website',
    bodyContent,
    jsonLd
  });
  writePage(p.path, html);
});

// 4. Prerender Blog Articles Dynamically from src/data/blogs
const blogsDir = path.join(rootDir, 'src/data/blogs');
const blogFiles = fs.readdirSync(blogsDir).filter(f => f.endsWith('.ts') && f !== 'types.ts' && f !== 'index.ts');

const blogArticles = blogFiles.map(file => {
  const content = fs.readFileSync(path.join(blogsDir, file), 'utf8');
  const idMatch = content.match(/id:\s*['"]([^'"]+)['"]/);
  const slugMatch = content.match(/slug:\s*['"]([^'"]+)['"]/);
  const titleMatch = content.match(/title:\s*['"`]([\s\S]*?)['"`],/);
  const seoTitleMatch = content.match(/seoTitle:\s*['"`]([\s\S]*?)['"`],/);
  const seoDescMatch = content.match(/seoDescription:\s*['"`]([\s\S]*?)['"`],/);
  const excerptMatch = content.match(/excerpt:\s*['"`]([\s\S]*?)['"`],/);
  const imageMatch = content.match(/image:\s*['"]([^'"]+)['"]/);
  const introMatch = content.match(/intro:\s*['"`]([\s\S]*?)['"`],/);
  const dateMatch = content.match(/date:\s*['"]([^'"]+)['"]/);
  const authorMatch = content.match(/name:\s*['"]([^'"]+)['"]/);
  const keywordsMatch = content.match(/keywords:\s*\[([\s\S]*?)\]/);
  const keywords = keywordsMatch 
    ? keywordsMatch[1].replace(/['"`\r\n]/g, '').split(',').map(s => s.trim()).filter(Boolean).join(', ') 
    : '';

  const id = idMatch ? idMatch[1] : file.replace('.ts', '');
  const slug = slugMatch ? slugMatch[1] : id;
  const rawTitle = titleMatch ? titleMatch[1].trim() : id;
  const seoTitle = seoTitleMatch ? seoTitleMatch[1].trim() : (rawTitle.includes('Sai Samarth') ? rawTitle : `${rawTitle} | Sai Samarth Tours`);
  const desc = seoDescMatch ? seoDescMatch[1].trim() : (excerptMatch ? excerptMatch[1].trim() : `Complete travel guide for ${rawTitle} from Bangalore.`);
  const image = imageMatch ? imageMatch[1] : '/shirdi-tour-hero-banner-desktop.webp';
  const intro = introMatch ? introMatch[1].trim() : (excerptMatch ? excerptMatch[1].trim() : desc);
  const date = dateMatch ? dateMatch[1] : '2026-01-15';
  const author = authorMatch ? authorMatch[1] : 'Sai Samarth Travel Editorial Team';

  return {
    id,
    slug,
    title: seoTitle,
    desc,
    keywords,
    image,
    h1: rawTitle,
    intro,
    date,
    author
  };
});

function buildBlogBody(blog) {
  return `
    <div style="font-family:system-ui,-apple-system,sans-serif;color:#1f2937;background:#f9fafb;min-height:100vh;">
      ${renderSharedNav()}
      <main style="max-width:900px;margin:0 auto;padding:40px 20px;">
        <nav aria-label="Breadcrumb" style="font-size:0.875rem;color:#6b7280;margin-bottom:20px;">
          <a href="/" style="color:#114088;text-decoration:none;">Home</a> &gt; 
          <a href="/blog" style="color:#114088;text-decoration:none;">Blog</a> &gt; 
          <span>${blog.title}</span>
        </nav>
        <article>
          <header style="margin-bottom:30px;">
            <span style="display:inline-block;background:#eff6ff;color:#1d4ed8;padding:4px 12px;border-radius:9999px;font-size:0.875rem;font-weight:700;margin-bottom:12px;">Travel &amp; Pilgrimage Guide</span>
            <h1 style="font-size:2.25rem;font-weight:800;color:#114088;line-height:1.25;margin:0 0 16px 0;">${blog.h1}</h1>
            <p style="font-size:1.15rem;line-height:1.6;color:#4b5563;margin-bottom:20px;">${blog.intro}</p>
          </header>
          <div style="margin-bottom:30px;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
            <img src="${blog.image}" alt="${blog.title}" style="width:100%;max-height:480px;object-fit:cover;display:block;" />
          </div>
          <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;padding:24px;margin-bottom:30px;">
            <h2 style="font-size:1.35rem;font-weight:800;color:#114088;margin-top:0;margin-bottom:12px;">Plan Your Pilgrimage with Sai Samarth Tours Bangalore</h2>
            <p style="color:#374151;line-height:1.6;margin-bottom:16px;">
              Looking for verified flight bookings, confirmed VIP darshan, sanitized luxury transportation, and 3-star AC hotel stays from Bangalore? Contact our expert travel advisors today.
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <a href="/tour-packages" style="background:#EA580C;color:#ffffff;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:700;">Explore All Packages &rarr;</a>
              <a href="/contact" style="background:#114088;color:#ffffff;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:700;">Bangalore Office Consultation</a>
            </div>
          </div>
        </article>
      </main>
      ${renderSharedFooter()}
    </div>
  `;
}

console.log(`Prerendering ${blogArticles.length} blog posts with crawlable HTML & Article schema...`);

blogArticles.forEach(blog => {
  const bodyContent = buildBlogBody(blog);
  const absoluteImage = blog.image.startsWith('http') ? blog.image : `https://saisamarthtours.com${blog.image.startsWith('/') ? '' : '/'}${blog.image}`;
  const seo = getSEOForBlog(blog.slug) || getSEOForBlog(blog.id);
  const blogTitle = seo ? seo.title : blog.title;
  const blogDesc = seo ? seo.description : blog.desc.slice(0, 155);
  const blogKeywords = seo ? [seo.primaryKeyword, ...seo.secondaryKeywords].join(', ') : (blog.keywords || '');

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      'headline': blog.h1,
      'description': blogDesc.slice(0, 160),
      'keywords': blogKeywords,
      'image': absoluteImage,
      'author': {
        '@type': 'Person',
        'name': blog.author
      },
      'publisher': {
        '@type': 'TravelAgency',
        'name': 'Sai Samarth Tours',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://saisamarthtours.com/sai-samarth-tours-logo.webp'
        }
      },
      'datePublished': blog.date,
      'mainEntityOfPage': `https://saisamarthtours.com/blog/${blog.slug}`,
      'speakable': {
        '@type': 'SpeakableSpecification',
        'cssSelector': ['h1', 'article p']
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://saisamarthtours.com/' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Travel Guides & Blog', 'item': 'https://saisamarthtours.com/blog' },
        { '@type': 'ListItem', 'position': 3, 'name': blog.h1, 'item': `https://saisamarthtours.com/blog/${blog.slug}` }
      ]
    }
  ];

  const html = generateHtml({
    title: blogTitle,
    description: blogDesc,
    keywords: blogKeywords,
    url: `/blog/${blog.slug}`,
    image: blog.image,
    type: 'article',
    bodyContent,
    jsonLd
  });

  writePage(`blog/${blog.slug}`, html);
  if (blog.id !== blog.slug) {
    writePage(`blog/${blog.id}`, generateRedirectHtml(`/blog/${blog.slug}`));
  }
});

// 5. Generate Standalone 404.html with noindex
function generate404Html() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Not Found (404) | Sai Samarth Tours Bangalore</title>
  <meta name="description" content="The page you are looking for might have been moved or removed. Explore our popular pilgrimage and holiday tour packages from Bangalore.">
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" type="image/jpeg" href="/sai-samarth-tours-logo.webp">
  <style>
    body { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #FBF9F5; color: #1C1C1C; margin: 0; padding: 0; min-height: 100vh; display: flex; flex-direction: column; }
    .header { background: #ffffff; border-bottom: 1px solid #e5e7eb; padding: 14px 24px; display: flex; align-items: center; justify-content: space-between; }
    .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: #114088; font-weight: 800; font-size: 1.25rem; }
    .brand img { border-radius: 8px; width: 44px; height: 44px; }
    .main { flex: 1; max-width: 680px; margin: 40px auto; padding: 32px 24px; background: #ffffff; border-radius: 24px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); text-align: center; border: 1px solid #f3f4f6; }
    .code { font-size: 4.5rem; font-weight: 900; color: #EA580C; margin: 0; line-height: 1; }
    h1 { font-size: 1.75rem; color: #114088; margin: 16px 0 8px 0; font-weight: 800; }
    p { color: #4b5563; line-height: 1.6; font-size: 1rem; margin-bottom: 28px; }
    .links { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom: 28px; text-align: left; }
    .link-item { padding: 14px 18px; border-radius: 12px; background: #F8FAFC; border: 1px solid #E2E8F0; color: #114088; text-decoration: none; font-weight: 700; font-size: 0.9rem; display: flex; justify-content: space-between; align-items: center; transition: all 0.2s; }
    .link-item:hover { background: #EEF2F6; border-color: #CBD5E1; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
    .btn-primary { background: #114088; color: #ffffff; padding: 12px 28px; border-radius: 9999px; text-decoration: none; font-weight: 700; font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; }
    .btn-whatsapp { background: #25D366; color: #ffffff; padding: 12px 28px; border-radius: 9999px; text-decoration: none; font-weight: 700; font-size: 0.875rem; }
    .footer { background: #114088; color: #94a3b8; padding: 24px; text-align: center; font-size: 0.85rem; }
  </style>
</head>
<body>
  <header class="header">
    <a href="/" class="brand">
      <img src="/sai-samarth-tours-logo.webp" alt="Sai Samarth Tours Logo" width="44" height="44">
      <span>Sai Samarth Tours</span>
    </a>
    <a href="/tour-packages" style="color:#114088;text-decoration:none;font-weight:700;font-size:0.9rem;">All Packages &rarr;</a>
  </header>
  <main class="main">
    <div class="code">404</div>
    <h1>Page Not Found</h1>
    <p>The pilgrimage route or tour page you're looking for doesn't exist or has been relocated. Explore our popular tour packages departing directly from Bangalore Kempegowda Airport (BLR):</p>
    <div class="links">
      <a href="/shirdi-tour-packages" class="link-item"><span>Shirdi Tour Packages</span><span>&rarr;</span></a>
      <a href="/pilgrimage-tour-packages" class="link-item"><span>Pilgrimage Yatras</span><span>&rarr;</span></a>
      <a href="/bus-packages" class="link-item"><span>Deluxe Bus Tours</span><span>&rarr;</span></a>
      <a href="/domestic-tour-packages" class="link-item"><span>Domestic Vacations</span><span>&rarr;</span></a>
      <a href="/international-tour-packages" class="link-item"><span>International Tours</span><span>&rarr;</span></a>
      <a href="/senior-citizen-tour-packages" class="link-item"><span>Senior Citizen Care</span><span>&rarr;</span></a>
    </div>
    <div class="actions">
      <a href="/" class="btn-primary">Return to Homepage</a>
      <a href="https://wa.me/919187711649?text=Hello%20Sai%20Samarth%20Tours%2C%20I%20am%20looking%20for%20tour%20packages%20from%20Bangalore." target="_blank" rel="noopener noreferrer" class="btn-whatsapp">Chat on WhatsApp</a>
    </div>
  </main>
  <footer class="footer">
    &copy; ${new Date().getFullYear()} Sai Samarth Tours. Bangalore's Premier Pilgrimage & Holiday Specialist.
  </footer>
</body>
</html>`;
}

const html404 = generate404Html();
fs.writeFileSync(path.join(distDir, '404.html'), html404, 'utf8');
fs.writeFileSync(path.join(rootDir, 'public/404.html'), html404, 'utf8');

// 6. Write Dedicated Redirect Pages for Core Aliases
writePage('packages', generateRedirectHtml('/tour-packages'));
writePage('destinations', generateRedirectHtml('/tour-packages'));
writePage('family-tour-packages', generateRedirectHtml('/family-tour-packages-from-bangalore'));
writePage('destinations/puri-jagannath', generateRedirectHtml('/destinations/puri'));
writePage('destinations/indore-ujjain', generateRedirectHtml('/package/indore-ujjain-omkareshwar-tour-package-from-bangalore'));

console.log('Successfully prerendered Open Graph social previews and crawlable HTML for all packages, destinations, blogs, and category pages!');
