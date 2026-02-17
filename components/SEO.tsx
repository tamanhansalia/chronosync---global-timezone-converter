import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: string;
  jsonLd?: Record<string, any>;
  keywords?: string[];
}

export const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  canonical,
  image = "https://chronosync.app/og-image.jpg",
  type = "website",
  jsonLd,
  keywords = []
}) => {
  const defaultDesc = "A modern, high-precision timezone converter and world clock. Convert time between cities, find time differences, and schedule meetings efficiently across timezones.";
  const siteUrl = "https://chronosync.app";
  const fullUrl = canonical ? `${siteUrl}${canonical}` : siteUrl;
  const finalDesc = description || defaultDesc;

  const defaultKeywords = [
    "timezone converter", "world clock", "time difference", "meeting planner", 
    "gmt offset", "utc converter", "est to ist", "pst to est", "time zone map", "convert time"
  ];
  
  const finalKeywords = [...new Set([...keywords, ...defaultKeywords])].join(", ");

  return (
    <Helmet>
      <title>{title} | ChronoSync</title>
      <meta name="description" content={finalDesc} />
      <link rel="canonical" href={fullUrl} />
      
      {/* Basic Meta */}
      <meta name="application-name" content="ChronoSync" />
      <meta name="keywords" content={finalKeywords} />
      <meta name="author" content="ChronoSync" />
      <meta name="theme-color" content="#0ea5e9" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="ChronoSync" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={finalDesc} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={finalDesc} />
      <meta name="twitter:image" content={image} />

      {/* PWA / Mobile */}
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content="ChronoSync" />

      {/* Structured Data (JSON-LD) */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
};