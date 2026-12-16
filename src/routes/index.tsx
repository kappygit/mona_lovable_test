import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useMemo } from "react";
import { ArrowRight, Instagram, MessageCircle } from "lucide-react";
import { categories, gallery, site, videos, whatsappLink } from "@/content/site";
import { HeroAutoplayVideo } from "@/components/site/Showcase";

const VideoCarousel3D = lazy(() =>
  import("@/components/site/VideoCarousel3D").then((m) => ({ default: m.VideoCarousel3D })),
);
const HomeBelowFold = lazy(() => import("@/components/site/HomeBelowFold"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohini Creation — Creation By Mohini | Custom Designer Stitching" },
      {
        name: "description",
        content:
          "Custom suits, bridal blouses, lehengas, Alia-cut outfits, and kids wear. Explore designs and enquire on WhatsApp.",
      },
      { property: "og:title", content: "Mohini Creation — Designer outfits tailored to your fit" },
      {
        property: "og:description",
        content:
          "Custom suits, blouses, lehengas, and bridal outfits. Explore designs and enquire on WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: site.images.hero }],
  }),
  component: Home,
});

function Home() {
  const instagramCount = useMemo(
    () => gallery.filter((g) => g.source === "reel" || g.source === "post").length,
    [],
  );

  useEffect(() => {
    const win = window as Window & { __mcAppReady?: boolean };
    win.__mcAppReady = true;
    window.dispatchEvent(new Event("app-ready"));
  }, []);

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pt-6 md:grid-cols-2 md:items-start md:pt-12">
        <div className="order-2 min-w-0 md:sticky md:top-24 md:order-1 md:py-10">
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <Instagram className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>{site.signature}</span>
            <span className="text-muted-foreground">· @{site.instagramHandle}</span>
          </a>
          <h1 className="mt-4 max-w-lg font-display text-5xl leading-[1.03] font-semibold md:text-7xl">
            Styled for you, tailored to fit.
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            {site.intro}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link to="/gallery" className="btn-primary">
              View Designs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink("Hello, I would like to enquire about a custom outfit.")}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </div>
          <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-5 text-sm">
            <div>
              <dt className="text-muted-foreground">Total designs</dt>
              <dd className="mt-0.5 font-display text-2xl font-semibold tabular-nums">
                {gallery.length}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Instagram showcase</dt>
              <dd className="mt-0.5 font-display text-2xl font-semibold tabular-nums">
                {instagramCount}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Categories</dt>
              <dd className="mt-0.5 font-display text-2xl font-semibold tabular-nums">
                {categories.length}
              </dd>
            </div>
          </dl>
        </div>
        <div className="order-1 flex min-w-0 flex-col gap-8 md:order-2">
          <img
            data-hero-image="true"
            src={site.images.hero}
            alt="Rose anarkali suit — signature design"
            width={1024}
            height={1536}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-xl object-cover object-top shadow-card md:aspect-[3/4]"
          />
          <HeroAutoplayVideo src={site.heroVideo} poster={site.images.heroVideoPoster} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20">
        <div className="mb-6 text-center">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">Video highlights</h2>
          <p className="mt-2 text-sm text-muted-foreground md:text-base">
            Real drape, movement, and hand-finished craftsmanship from the studio.
          </p>
        </div>
        <Suspense
          fallback={<div className="mx-auto h-[min(145vw,590px)] min-h-[390px] max-w-5xl" />}
        >
          <VideoCarousel3D videos={videos} />
        </Suspense>
      </section>

      <Suspense fallback={<div className="mx-auto max-w-6xl px-4 pt-20 min-h-[600px]" />}>
        <HomeBelowFold />
      </Suspense>
    </>
  );
}
