import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Bag — RORA" },
      {
        name: "description",
        content:
          "Review the pieces in your RORA bag, adjust sizes and quantities, and see your order total before checkout.",
      },
      { property: "og:title", content: "Your Bag — RORA" },
      {
        property: "og:description",
        content: "Review your RORA bag and order total.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

const SHIPPING_THRESHOLD = 250;
const SHIPPING_FEE = 12;

function CartPage() {
  const { lines, subtotal, setQuantity, remove, clear, count } = useCart();
  const shipping = lines.length === 0 || subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main
        data-nav-tone="light"
        className="mx-auto w-full max-w-[1400px] flex-1 px-6 pb-20 pt-32 md:px-12 md:pb-28 md:pt-40"
      >
        <p className="label-caps text-muted-foreground">Bag</p>
        <h1 className="mt-6 text-4xl md:text-6xl">
          {count === 0 ? "Your bag is empty." : `${count} piece${count > 1 ? "s" : ""}.`}
        </h1>

        {lines.length === 0 ? (
          <div className="mt-10">
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Nothing here yet. The first edit is three pieces — start with the one you'd
              wear this week.
            </p>
            <Link to="/collection" className="btn-ink mt-10">
              Shop the collection
            </Link>
          </div>
        ) : (
          <div className="mt-14 grid gap-14 lg:grid-cols-[1.6fr_1fr]">
            <ul className="divide-y divide-border border-y border-border">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex gap-6 py-8">
                  <Link to="/product/$slug" params={{ slug: l.slug }} className="shrink-0">
                    <img
                      src={l.image}
                      alt={l.name}
                      width={160}
                      height={200}
                      loading="lazy"
                      className="h-40 w-32 object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-6">
                      <div>
                        <Link
                          to="/product/$slug"
                          params={{ slug: l.slug }}
                          className="link-underline"
                        >
                          {l.name}
                        </Link>
                        <p className="mt-2 text-xs text-muted-foreground">
                          Size {l.size} · {formatPrice(l.price)} each
                        </p>
                      </div>
                      <p className="text-sm">{formatPrice(l.price * l.quantity)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-6">
                      <div className="flex items-center gap-5 border border-input px-4 py-2">
                        <button
                          aria-label={`Decrease quantity of ${l.name}`}
                          onClick={() => setQuantity(l.slug, l.size, l.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="text-sm">{l.quantity}</span>
                        <button
                          aria-label={`Increase quantity of ${l.name}`}
                          onClick={() => setQuantity(l.slug, l.size, l.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => remove(l.slug, l.size)}
                        className="label-caps text-muted-foreground link-underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit bg-secondary p-8">
              <p className="label-caps text-muted-foreground">Order summary</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Shipping</dt>
                  <dd>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-border pt-4 text-base">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-muted-foreground">
                {shipping === 0
                  ? "Complimentary UK & EU delivery included."
                  : `Spend ${formatPrice(SHIPPING_THRESHOLD - subtotal)} more for free delivery.`}
              </p>
              <button className="btn-ink mt-8 w-full" disabled>
                Checkout opens at launch
              </button>
              <div className="mt-6 flex justify-between">
                <Link to="/collection" className="label-caps link-underline">
                  Continue shopping
                </Link>
                <button onClick={clear} className="label-caps text-muted-foreground link-underline">
                  Clear bag
                </button>
              </div>
            </aside>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
