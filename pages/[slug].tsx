import type { GetStaticPaths, GetStaticProps } from "next";
import ConverterView from "@/components/ConverterView";
import { COUNTRY_SLUGS } from "@/constants";

interface SlugPageProps {
  slug: string;
}

export default function LegacySlugPage({ slug }: SlugPageProps) {
  return <ConverterView slug={slug} noIndex />;
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = Object.keys(COUNTRY_SLUGS).map((slug) => ({
    params: { slug }
  }));

  return {
    paths,
    fallback: false
  };
};

export const getStaticProps: GetStaticProps<SlugPageProps> = async (context) => {
  const slug = String(context.params?.slug || "").toLowerCase();

  if (!COUNTRY_SLUGS[slug]) {
    return {
      notFound: true
    };
  }

  return {
    props: {
      slug
    }
  };
};
