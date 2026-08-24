import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { Leaf, Ruler, Package, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { products, formatPrice } from "@/lib/products";
import heroBg from "@/assets/hero-newbg.jpg";
import section5Bg from "@/assets/section-5.jpg";
import occasionDesk from "@/assets/occasion-desk.jpg";
import occasionDinner from "@/assets/occasion-dinner.jpg";
import occasionOffDuty from "@/assets/occasion-offduty.jpg";
import occasionWeekend from "@/assets/occasion-weekend.jpg";
import occasionLastCall from "@/assets/occasion-lastcall.jpg";
import social1 from "@/assets/social-1.jpg";
import social2 from "@/assets/social-2.jpg";
import social3 from "@/assets/social-3.jpg";
import social4 from "@/assets/social-4.jpg";
import social5 from "@/assets/social-5.jpg";
import social6 from "@/assets/social-6.jpg";

const occasions = [
  {
    label: "The Desk Hour",
    category: "Trousers & Blazers",
    src: occasionDesk,
    alt: "Woman in a structured espresso blazer and wide-leg trousers beside a sunlit desk",
  },
  {
    label: "The Dinner Table",
    category: "Dresses",
    src: occasionDinner,
    alt: "Woman in a long satin column dress at a candlelit dinner table",
  },
  {
    label: "Off-Duty",
    category: "Tops & Knits",
    src: occasionOffDuty,
    alt: "Woman in a cream knit and tailored trousers relaxing on a linen sofa",
  },
  {
    label: "The Weekend",
    category: "Co-ords",
    src: occasionWeekend,
    alt: "Woman walking a sunlit street in a matching tailored co-ord set",
  },
  {
    label: "Last Call",
    category: "Skirts & Slips",
    src: occasionLastCall,
    alt: "Woman in a satin slip skirt and fine knit in a warm-lit doorway at night",
  },
] as const;

const values: { label: string; copy: string; Icon: LucideIcon }[] = [
  {
    label: "Fabric first",
    copy: "Considered, natural-first materials chosen for how they wear over time.",
    Icon: Leaf,
  },
  {
    label: "Cut to last",
    copy: "Structured tailoring drafted for repeat wear, not a single season.",
    Icon: Ruler,
  },
  {
    label: "Considered packaging",
    copy: "Minimal, thoughtful, gift-ready — nothing you'd rush to throw away.",
    Icon: Package,
  },
  {
    label: "Here to help",
    copy: "Real replies from a small team whenever you reach out.",
    Icon: MessageCircle,
  },
];

const social = [
  { src: social1, alt: "Close-up of warm cream wool crepe fabric folds" },
  { src: social2, alt: "Detail of a tailored blazer cuff and button" },
  { src: social3, alt: "Hands adjusting the belt of a warm brown tailored coat" },
  { src: social4, alt: "Folded tailored garments in cream and espresso tones on linen" },
  { src: social5, alt: "Back view of a woman in a structured cream blazer in sunlight" },
  { src: social6, alt: "Satin slip dress hem catching warm evening light" },
] as const;


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RORA — Structured. Bold. Yours." },
      {
        name: "description",
        content:
          "An elevated take on power dressing. Structured, tailored womenswear versatile enough for dinner, downtime and everything between. Launching soon.",
      },
      { property: "og:title", content: "RORA — Structured. Bold. Yours." },
      {
        property: "og:description",
        content:
          "An elevated take on power dressing. Structured, tailored womenswear versatile enough for dinner, downtime and everything between. Launching soon.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader startTone="dark" />
      <main className="flex-1">
        {/* Hero */}
        <section
          data-nav-tone="dark"
          className="relative isolate min-h-[92svh] w-full overflow-hidden md:min-h-screen"
        >
          <img
            src={heroBg}
            alt="Three women in tailored suits — burgundy waistcoat, grey blazer, and white double-breasted — walking together on a tennis court"
            width={2200}
            height={1380}
            className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(to top, color-mix(in oklab, var(--java) 94%, transparent) 0%, color-mix(in oklab, var(--java) 66%, transparent) 40%, color-mix(in oklab, var(--soil) 38%, transparent) 75%, color-mix(in oklab, var(--soil) 22%, transparent) 100%)",
            }}
          />

          <div className="mx-auto flex min-h-[92svh] max-w-[1400px] flex-col justify-end px-6 pb-16 text-ivory md:min-h-screen md:px-12 md:pb-24">
            <div className="fade-up max-w-3xl">
              <p className="label-caps text-sage-green">Pre-launch — Autumn 2026</p>
              <h1 className="mt-6 text-[2.75rem] leading-[1.02] md:text-6xl lg:text-7xl">
                An elevated take on power dressing.
              </h1>
              <p className="mt-7 max-w-md text-base leading-relaxed opacity-85">
                Structured pieces built to move with you — to dinner, to the door, to
                nowhere at all.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link to="/collection" className="btn-outline-cream">
                  Explore the Collection
                </Link>
                <Link to="/contact" className="label-caps self-center link-underline">
                  Notify me
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Brand line */}
        <section
          data-nav-tone="light"
          className="border-b border-border"
          style={{
            background:
              "linear-gradient(135deg, var(--sage-green) 0%, color-mix(in oklab, var(--sage-green) 65%, var(--ivory) 35%) 100%)",
          }}
        >
          <div className="mx-auto max-w-[1400px] px-6 py-20 text-center md:px-12 md:py-28">
            <h2 className="text-3xl leading-tight text-java md:text-5xl">
              Structured. Bold. Yours.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-java md:text-base">
              Tailoring without the boardroom. Every RORA piece is cut to hold its shape
              and worn however the evening goes.
            </p>
          </div>
        </section>

        {/* Teasers */}
        <section
          data-nav-tone="light"
          className="mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-28"
        >
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-2xl md:text-4xl">First pieces</h2>
            <Link to="/collection" className="label-caps link-underline whitespace-nowrap">
              View all
            </Link>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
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
        </section>

        {/* Shop by occasion */}
        <section
          data-nav-tone="light"
          className="mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-28"
        >
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-4xl">Made for wherever you're headed</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              Five ways to wear the collection, from the desk to last call.
            </p>
          </div>
          <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
            {occasions.map((o) => (
              <Link
                key={o.label}
                to="/collection"
                className="group w-[64%] shrink-0 snap-start sm:w-[42%] lg:w-auto"
              >
                <div className="overflow-hidden bg-secondary">
                  <img
                    src={o.src}
                    alt={o.alt}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-sage-green"
                    aria-hidden="true"
                  />
                  <p className="label-caps">{o.label}</p>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{o.category}</p>
              </Link>
            ))}
          </div>
        </section>



        {/* Editorial band */}
        <section data-nav-tone="dark" className="relative isolate overflow-hidden">
          <img
            src={section5Bg}
            alt="Two women in tailored suits reading Grazia and Filmfare magazines against an orange shutter"
            width={1920}
            height={2558}
            loading="lazy"
            className="absolute inset-0 -z-10 h-full w-full object-cover object-top"
          />
          <div
            className="absolute inset-0 -z-10"
            style={{ background: "color-mix(in oklab, var(--soil) 45%, transparent)" }}
          />
          <div className="mx-auto max-w-[1400px] px-6 py-28 text-ivory md:px-12 md:py-40">
            <div className="max-w-lg">
              <p className="label-caps text-sage-green">The house</p>
              <h2 className="mt-6 text-3xl leading-tight md:text-5xl">
                Clothes with a spine, worn softly.
              </h2>
              <p className="mt-6 text-sm leading-relaxed opacity-85 md:text-base">
                We design for the woman who dresses for herself first. Considered
                construction, warm neutral palettes, and a fit that never asks for an
                occasion.
              </p>
              <Link to="/about" className="btn-outline-cream mt-10">
                Our story
              </Link>
            </div>
          </div>
        </section>

        {/* Value strip */}
        <section data-nav-tone="light" className="border-y border-border bg-secondary">
          <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-20">
            <h2 className="text-2xl md:text-4xl">What holds it together</h2>
            <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v) => (
                <div key={v.label}>
                  <v.Icon className="h-7 w-7 text-sage-green" />
                  <p className="label-caps mt-5">{v.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section data-nav-tone="dark" className="bg-soil text-ivory">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-28">
            <div className="grid gap-10 md:grid-cols-2 md:items-end">
              <div>
                <span className="rule-sceptre" aria-hidden="true" />
                <p className="label-caps mt-6 text-sage-green">Pre-launch</p>
                <h2 className="mt-5 text-3xl leading-tight md:text-5xl">
                  Be first through the door.
                </h2>
              </div>
              <form
                className="flex flex-col gap-4 sm:flex-row"
                onSubmit={(e) => e.preventDefault()}
              >
                <label htmlFor="notify-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="notify-email"
                  type="email"
                  required
                  placeholder="Email address"
                  className="w-full border-b border-current bg-transparent pb-3 text-sm outline-none transition-colors placeholder:opacity-60 focus:border-sage-green"
                />
                <button type="submit" className="btn-sceptre whitespace-nowrap">
                  Notify me
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Follow along */}
        <section
          data-nav-tone="light"
          style={{
            background:
              "linear-gradient(315deg, var(--sage-green) 0%, color-mix(in oklab, var(--sage-green) 65%, var(--ivory) 35%) 100%)",
          }}
        >
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="text-2xl text-java md:text-4xl">Follow along</h2>
                <p className="mt-3 text-sm text-java">A closer look between drops.</p>
              </div>
              {/* PLACEHOLDER handle — social account not confirmed yet, update before launch. */}
              <a
                href="https://instagram.com/wearrora"
                target="_blank"
                rel="noreferrer noopener"
                className="label-caps link-underline text-java"
                style={{ "--link-underline-color": "var(--java)" } as CSSProperties}
              >
                @wearrora
              </a>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
              {social.map((s) => (
                <img
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  width={800}
                  height={800}
                  loading="lazy"
                  className="aspect-square w-full bg-secondary object-cover"
                />
              ))}
            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
    </div>
  );
}
