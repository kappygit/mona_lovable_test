import { createFileRoute } from "@tanstack/react-router";
import { services } from "@/content/site";
import { PageHeader } from "@/components/site/Layout";
import { ServiceCard } from "@/components/site/Showcase";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Mohini Creation" },
      {
        name: "description",
        content:
          "Designer blouses, bridal & festive lehengas, Alia-cut suits, kids custom outfits, and alterations by Mohini Creation.",
      },
      { property: "og:title", content: "Services — Mohini Creation" },
      {
        property: "og:description",
        content:
          "Custom stitching, bridal blouses, lehengas, suits, and kids ethnic wear by Mohini Creation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHeader
        title="What we craft"
        text="Pricing is confirmed directly by the designer based on your design, embroidery work, and fabric."
      />
      <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <ServiceCard
            key={s.name}
            service={s}
            headingLevel="h2"
            imageAspectClass="aspect-[4/3]"
            actionVariant="buttons"
          />
        ))}
      </div>
    </>
  );
}
