import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — RORA" },
      {
        name: "description",
        content:
          "Answers on RORA sizing, fabrics, launch timing, shipping and returns for our pre-launch collection.",
      },
      { property: "og:title", content: "FAQ — RORA" },
      {
        property: "og:description",
        content: "Sizing, fabrics, launch timing, shipping and returns.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Faq,
});

const faqs = [
  {
    q: "When does RORA launch?",
    a: "The first edit arrives Autumn 2026. Join the list and you'll hear before anyone else.",
  },
  {
    q: "How does the tailoring fit?",
    a: "Structured through the shoulder, relaxed through the body. If you're between sizes, take the smaller one.",
  },
  {
    q: "What fabrics do you use?",
    a: "Italian wool crepe, silk satin and a heavyweight cotton twill, sourced from mills we work with directly.",
  },
  {
    q: "Where do you ship?",
    a: "Worldwide from launch, with tracked delivery and duties calculated at checkout.",
  },
  {
    q: "Can I return a piece?",
    a: "Yes — 30 days from delivery, unworn with tags attached.",
  },
];

function Faq() {
  return (
    <PageShell eyebrow="Help" title="Frequently asked.">
      <dl className="mt-14 max-w-2xl divide-y divide-border border-t border-border">
        {faqs.map((f) => (
          <div key={f.q} className="py-8">
            <dt className="text-lg md:text-xl" style={{ fontFamily: "var(--font-display)" }}>
              {f.q}
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</dd>
          </div>
        ))}
      </dl>
    </PageShell>
  );
}
