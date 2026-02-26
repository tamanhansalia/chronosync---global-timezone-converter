import { SEO } from "@/components/SEO";

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About ChronoSync"
        description="ChronoSync helps distributed teams and travelers convert global time quickly and accurately."
        canonical="/about"
        keywords={[
          "about chronosync",
          "timezone app",
          "world time tool",
          "rtimezone"
        ]}
      />

      <section className="max-w-3xl mx-auto py-8 space-y-6">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          About ChronoSync
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
          ChronoSync is a global timezone converter built for remote teams, cross-border
          operations, and travelers who need reliable, real-time time conversion.
        </p>
        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
          The app supports world clock comparisons, country-focused pages, timezone lookup,
          and fast date/time conversion with SEO-first static routing in Next.js.
        </p>
      </section>
    </>
  );
}
