import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  /** Use the title exactly as given, without adding " | SellSync". */
  fullTitle?: boolean;
  description?: string;
  keywords?: string[];
  name?: string;
  type?: string;
  image?: string;
  url?: string;
}

// Tags written statically in index.html for crawlers that don't run JavaScript.
// Helmet adds its own copies, so the static ones are removed once the app has loaded.
const STATIC_HEAD_TAGS = [
  'meta[name="description"]',
  'meta[name="keywords"]',
  'meta[property="og:title"]',
  'meta[property="og:description"]',
  'meta[property="og:type"]',
  'meta[property="og:image"]',
  'meta[name="twitter:card"]',
  'meta[name="twitter:image"]',
];

export default function SEO({
  title,
  fullTitle = false,
  description,
  keywords,
  name = 'SellSync',
  type = 'website',
  image,
  url
}: SEOProps) {
  const defaultDescription = "Manage your retail business with SellSync POS. Explore software, hardware and inventory tools, and book a personalized demo.";
  const siteTitle = "Retail POS Software & Hardware | SellSync";
  const metaDescription = description || defaultDescription;
  const pageTitle = title ? (fullTitle ? title : `${title} | ${name}`) : siteTitle;
  const absoluteImage = image && image.startsWith('/') && typeof window !== 'undefined' ? `${window.location.origin}${image}` : image;

  useEffect(() => {
    document.head
      .querySelectorAll(STATIC_HEAD_TAGS.map((s) => `${s}:not([data-rh])`).join(','))
      .forEach((el) => el.remove());
  }, []);

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{pageTitle}</title>
      <meta name='description' content={metaDescription} />
      {keywords && keywords.length > 0 && <meta name='keywords' content={keywords.join(', ')} />}
      {url && <link rel='canonical' href={url} />}

      {/* Open Graph tags */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metaDescription} />
      {absoluteImage && <meta property="og:image" content={absoluteImage} />}
      {url && <meta property="og:url" content={url} />}

      {/* Twitter tags */}
      <meta name="twitter:creator" content={name} />
      <meta name="twitter:card" content={absoluteImage ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={metaDescription} />
      {absoluteImage && <meta name="twitter:image" content={absoluteImage} />}
    </Helmet>
  );
}
