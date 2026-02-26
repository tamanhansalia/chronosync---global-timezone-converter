import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Globe } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { COUNTRY_SLUGS } from "../constants";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const pathname = router.asPath.split("?")[0];

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-500">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-100 dark:border-zinc-800 bg-white/70 dark:bg-dark-bg/70 backdrop-blur-xl transition-colors duration-500">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="bg-brand-500 text-white p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
              <Globe className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight text-zinc-900 dark:text-white">
              Chrono<span className="text-brand-500">Sync</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 bg-zinc-100/50 dark:bg-zinc-800/50 p-1 rounded-full border border-zinc-200 dark:border-zinc-700/50 backdrop-blur-sm">
            {Object.entries(COUNTRY_SLUGS)
              .slice(0, 5)
              .map(([slug, config]) => {
                const isActive =
                  pathname === `/country/${slug}` || pathname === `/${slug}`;

                return (
                  <Link
                    key={slug}
                    href={`/country/${slug}`}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    {config.name}
                  </Link>
                );
              })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 pt-28 pb-12">{children}</main>

      <footer className="border-t border-zinc-100 dark:border-dark-border bg-white dark:bg-dark-bg transition-colors duration-500">
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <span className="font-bold text-zinc-900 dark:text-white text-lg">ChronoSync</span>
              <p className="text-sm text-zinc-500 dark:text-dark-muted mt-2 max-w-xs">
                Precision world clock and timezone converter designed for remote teams and travelers.
              </p>
            </div>
            <div className="flex gap-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">
              <Link href="/" className="hover:text-brand-500 transition-colors">
                Converter
              </Link>
              <Link href="/about" className="hover:text-brand-500 transition-colors">
                About
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-500 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-zinc-100 dark:border-dark-border text-center text-xs text-zinc-400 dark:text-zinc-600">
            &copy; {new Date().getFullYear()} ChronoSync. Built with precision.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
