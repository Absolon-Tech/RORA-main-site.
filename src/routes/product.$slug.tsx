import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useCart } from "@/lib/cart";
import { getProduct, formatPrice, type Product } from "@/lib/products";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Unavailable — RORA" }, { name: "robots", content: "noindex" }],
      };
    }
    const { product } = loaderData;
    const title = `${product.name} — RORA`;
    return {
      meta: [
        { title },
        { name: "description", content: product.description.slice(0, 155) },
        { property: "og:title", content: title },
        { property: "og:description", content: product.description.slice(0, 155) },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  return <ProductDetail product={product} key={product.slug} />;
}

function ProductDetail({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes[2] ?? product.sizes[0]);
  const { add } = useCart();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main
        data-nav-tone="light"
        className="mx-auto grid max-w-[1400px] flex-1 gap-12 px-6 pb-20 pt-28 md:grid-cols-2 md:px-12 md:pb-28 md:pt-36"
      >
        <div className="bg-secondary">
          <img
            src={product.image}
            alt={product.alt}
            width={product.width}
            height={product.height}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="md:pt-6">
          <Link to="/collection" className="label-caps text-muted-foreground link-underline">
            Edit 01
          </Link>
          <h1 className="mt-5 text-4xl md:text-6xl">{product.name}</h1>
          <p className="mt-4 text-lg">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            {product.description}
          </p>

          <fieldset className="mt-10">
            <legend className="label-caps text-muted-foreground">Size</legend>
            <div className="mt-4 flex flex-wrap gap-3">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  aria-pressed={s === size}
                  className={`border px-4 py-2 text-xs tracking-widest transition-colors ${
                    s === size
                      ? "border-foreground bg-primary text-primary-foreground"
                      : "border-input hover:border-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            className="btn-ink mt-10 w-full sm:w-auto"
            onClick={() =>
              add({
                slug: product.slug,
                name: product.name,
                size,
                price: product.price,
                image: product.image,
              })
            }
          >
            Add to bag — {formatPrice(product.price)}
          </button>

          <dl className="mt-12 space-y-4 border-t border-border pt-8 text-sm">
            <div className="flex justify-between gap-6">
              <dt className="text-muted-foreground">Fabric</dt>
              <dd>{product.fabric}</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="text-muted-foreground">Fit</dt>
              <dd>{product.fit}</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd>Free UK &amp; EU delivery</dd>
            </div>
          </dl>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
