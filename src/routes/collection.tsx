import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { products, formatPrice } from "@/lib/products";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "The Collection — RORA" },
      {
        name: "description",
        content:
          "Shop the first edit of structured RORA pieces: the blazer, the dinner dress and the trouser, from £260.",
      },
      { property: "og:title", content: "The Collection — RORA" },
      {
        property: "og:description",
        content: "The first edit of structured RORA tailoring, from £260.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Collection,
});

function Collection() {
  return (
    <PageShell
      eyebrow="Edit 01"
      title="The first edit."
      intro="Three foundational pieces, cut to hold their shape and worn however the day goes."
    >
      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {products.map((p) => (
          <Link
            key={p.slug}
            to="/product/$slug"
            params={{ slug: p.slug }}
            className="group block"
          >
            <div className="overflow-hidden bg-secondary">
              <img
                src={p.image}
                alt={p.alt}
                width={p.width}
                height={p.height}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <p className="label-caps">{p.name}</p>
              <p className="text-sm">{formatPrice(p.price)}</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{p.note}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
