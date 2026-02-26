import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Globe, Info } from "lucide-react";
import { COUNTRY_SLUGS, ALL_ZONES } from "@/constants";
import { SEO } from "@/components/SEO";
import {
  formatDateInZone,
  formatTimeWithSeconds,
  getGmtOffset
} from "@/utils/timeUtils";

interface CountryInfoViewProps {
  slug: string;
  noIndex?: boolean;
}

const CountryInfoView: React.FC<CountryInfoViewProps> = ({ slug, noIndex = false }) => {
  const normalizedSlug = slug.toLowerCase();
  const countryConfig = COUNTRY_SLUGS[normalizedSlug];
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!countryConfig) {
    return null;
  }

  const pageTitle = `Current Time in ${countryConfig.name} - Time Zones & Clocks`;
  const pageDescription = `View all time zones in ${countryConfig.name}. Get accurate local time, UTC offsets, and DST details for every listed region in ${countryConfig.name}.`;

  const keywords = [
    `time in ${countryConfig.name}`,
    `${countryConfig.name} time zones`,
    `${countryConfig.name} world clock`,
    "timezone converter",
    "world clock"
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageTitle,
    url: `https://chronosync.app/country/${normalizedSlug}`,
    description: pageDescription
  };

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        canonical={`/country/${normalizedSlug}`}
        keywords={keywords}
        jsonLd={structuredData}
        noIndex={noIndex}
      />

      <div className="space-y-12">
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-brand-600 font-semibold uppercase tracking-wider text-sm">
            <Globe className="h-4 w-4" />
            <span>Country Guide</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
            Time in {countryConfig.name}
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg max-w-3xl">
            {countryConfig.name} has {countryConfig.zones.length} time{" "}
            {countryConfig.zones.length === 1 ? "zone" : "zones"}. Browse the current local
            time, UTC offsets, and zone details by region.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {countryConfig.zones.map((zone) => {
              const zoneInfo = ALL_ZONES.find((z) => z.iana === zone);
              const zoneLabel = zoneInfo?.label || zone.split("/").pop()?.replace(/_/g, " ") || zone;
              const zoneFlag = zoneInfo?.flag || countryConfig.flag;

              return (
                <article
                  key={zone}
                  className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        Time Zone
                      </p>
                      <h2 className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                        {zoneLabel}
                      </h2>
                    </div>
                    <span className="text-2xl" aria-label="country flag">
                      {zoneFlag}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 break-all">
                    {zone}
                  </p>
                  <div className="mt-4 space-y-1">
                    <p className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                      {formatTimeWithSeconds(now, zone)}
                    </p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {formatDateInZone(now, zone)}
                    </p>
                    <p className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                      {getGmtOffset(now, zone).replace("GMT", "UTC")}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="space-y-6">
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60">
              <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                <Info className="h-4 w-4" />
                <h3 className="text-xs uppercase tracking-widest font-bold">Country Details</h3>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-zinc-500 dark:text-zinc-400">Country</dt>
                  <dd className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {countryConfig.name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-zinc-500 dark:text-zinc-400">Total Zones</dt>
                  <dd className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {countryConfig.zones.length}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-zinc-500 dark:text-zinc-400">Default Zone</dt>
                  <dd className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                    {countryConfig.defaultZone}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="p-6 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/30">
              <h4 className="font-bold text-zinc-900 dark:text-zinc-100">Need a city comparison?</h4>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                Use the timezone converter to compare this country with any city worldwide.
              </p>
              <Link
                href={`/${normalizedSlug}`}
                className="mt-4 inline-flex text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                Open Converter
              </Link>
            </div>
          </aside>
        </section>

        <section className="border-t border-zinc-200 dark:border-zinc-800 pt-10">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            About Time Zones in {countryConfig.name}
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Time zones in {countryConfig.name} can vary by region. Keeping track of local
            times is useful for travel, business coordination, and remote communication.
          </p>
          <p className="mt-3 text-zinc-600 dark:text-zinc-300 leading-relaxed">
            This page updates in real time and lists each available zone for {countryConfig.name}
            with current local clock values and UTC offsets.
          </p>
        </section>
      </div>
    </>
  );
};

export default CountryInfoView;
