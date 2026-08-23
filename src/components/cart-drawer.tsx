import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

export function CartDrawer() {
  const { lines, isOpen, closeCart, subtotal, setQuantity, remove, count } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`}
    >
      <button
        aria-label="Close bag"
        onClick={closeCart}
        className={`absolute inset-0 bg-foreground/40 transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-6">
          <p className="label-caps">Your bag ({count})</p>
          <button onClick={closeCart} className="label-caps link-underline">
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="text-sm text-muted-foreground">Your bag is empty.</p>
            <Link to="/collection" onClick={closeCart} className="btn-ink">
              Shop the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex gap-4 py-6">
                  <img
                    src={l.image}
                    alt={l.name}
                    width={120}
                    height={150}
                    loading="lazy"
                    className="h-28 w-24 shrink-0 object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-4 text-sm">
                      <span>{l.name}</span>
                      <span>{formatPrice(l.price * l.quantity)}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">Size {l.size}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-4 border border-input px-3 py-1">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => setQuantity(l.slug, l.size, l.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="text-sm">{l.quantity}</span>
                        <button
                          aria-label="Increase quantity"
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
            <div className="border-t border-border px-6 py-6">
              <div className="flex justify-between text-sm">
                <span className="label-caps text-muted-foreground">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Shipping and duties calculated at checkout.
              </p>
              <Link to="/cart" onClick={closeCart} className="btn-ink mt-6 w-full">
                View bag
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
