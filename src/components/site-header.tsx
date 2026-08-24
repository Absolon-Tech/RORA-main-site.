import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ShoppingBag, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart";
import logoDark from "@/assets/logo-dark.png";
import logoLight from "@/assets/logo-light.png";

const nav = [
  { to: "/collection", label: "Collection" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

/**
 * Fixed header. Sections can opt into the light-on-dark treatment by setting
 * data-nav-tone="dark" — the header samples whichever section sits under it
 * while scrolling and flips its own tone to match.
 */
export function SiteHeader({ startTone = "light" }: { startTone?: "light" | "dark" }) {
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState<"light" | "dark">(startTone);
  const [scrolled, setScrolled] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const sections = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-nav-tone]"));

    const update = () => {
      setScrolled(window.scrollY > 8);
      const probe = 40;
      const active = sections().find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom > probe;
      });
      setTone((active?.dataset.navTone as "light" | "dark") ?? "light");
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const dark = tone === "dark";
  const solid = scrolled && !dark;

  return (
    <header
      data-tone={tone}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        dark ? "text-ivory" : "text-java"
      } ${
        solid
          ? "border-b border-border bg-background/92 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1400px] items-center justify-between px-6 transition-[padding] duration-500 md:px-12 ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <button
          className="label-caps md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav className="hidden gap-10 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="label-caps link-underline transition-colors hover:text-dusty-rose"
              activeProps={{ className: "text-dusty-rose opacity-100" }}
              inactiveProps={{ className: "opacity-75" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Logo swaps for contrast — light wordmark over dark sections, dark wordmark over light. */}
        <Link to="/" className="transition-opacity duration-500">
          <img
            src={dark ? logoLight : logoDark}
            alt="RORA"
            className={`w-auto transition-all duration-500 ${
              scrolled ? "h-6 md:h-7" : "h-7 md:h-8"
            }`}
          />
        </Link>

        <div className="flex items-center gap-5">
          <Link
            to="/cart"
            aria-label="View cart"
            className="hidden text-dusty-rose opacity-100 transition-opacity hover:opacity-70 md:inline-flex"
          >
            <ShoppingCart className="size-[18px]" strokeWidth={1.75} />
          </Link>
          <button
            onClick={openCart}
            aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
            className="relative inline-flex text-dusty-rose opacity-100 transition-opacity hover:opacity-70"
          >
            <ShoppingBag className="size-[18px]" strokeWidth={1.75} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-sceptre text-[10px] leading-none text-ivory">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-5 border-t border-border bg-background px-6 py-8 text-foreground md:hidden">
          {[...nav, { to: "/cart", label: "Cart" } as const].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="label-caps"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
