import Head from "next/head";
import { MASTER_SEO_KEYWORDS } from "@/data/seoKeywords";

interface SEOProps {
  title: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: string;
  jsonLd?: Record<string, unknown>;
  keywords?: string[];
  noIndex?: boolean;
}

const SITE_URL = "https://chronosync.app";
const DEFAULT_IMAGE = "https://chronosync.app/og-image.jpg";
const DEFAULT_DESCRIPTION =
  "A modern, high-precision timezone converter and world clock. Convert time between cities, find time differences, and schedule meetings efficiently across timezones.";

export const SEO = ({
  title,
  description,
  canonical,
  image = DEFAULT_IMAGE,
  type = "website",
  jsonLd,
  keywords = [],
  noIndex = false
}: SEOProps) => {
  const finalDescription = description || DEFAULT_DESCRIPTION;
  const fullUrl = canonical ? `${SITE_URL}${canonical}` : SITE_URL;
  const finalKeywords = Array.from(
    new Set([...keywords, ...MASTER_SEO_KEYWORDS])
  ).join(", ");

  return (
    <Head>
      <title>{`${title} | ChronoSync`}</title>
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={finalKeywords} />
      {noIndex ? <meta name="robots" content="noindex,follow" /> : null}
      <meta name="application-name" content="ChronoSync" />
      <meta name="author" content="ChronoSync" />
      <meta name="theme-color" content="#0ea5e9" />
      <link rel="canonical" href={fullUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="ChronoSync" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={image} />

      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta
        name="apple-mobile-web-app-status-bar-style"
        content="black-translucent"
      />
      <meta name="apple-mobile-web-app-title" content="ChronoSync" />

      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
    </Head>
  );
};
