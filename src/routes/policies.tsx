import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "Policies — RORA" },
      {
        name: "description",
        content:
          "RORA shipping, returns, privacy and terms — how we handle your order and your data.",
      },
      { property: "og:title", content: "Policies — RORA" },
      {
        property: "og:description",
        content: "Shipping, returns, privacy and terms at RORA.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Policies,
});

const sections = [
  {
    title: "Shipping",
    body: "Orders are dispatched within two working days of launch fulfilment beginning. Tracked worldwide delivery, with duties and taxes calculated at checkout.",
  },
  {
    title: "Returns",
    body: "Return any unworn piece with tags attached within 30 days of delivery for a full refund. Return shipping is complimentary within the UK and EU.",
  },
  {
    title: "Privacy",
    body: "We collect only what we need to reach you about your order or the launch. We never sell your data, and you can unsubscribe from the list at any time.",
  },
  {
    title: "Terms",
    body: "By using this site you agree to our terms of sale. Pre-launch pricing and availability are indicative and may change before the collection is released.",
  },
];

function Policies() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Policies."
      intro="The details, plainly stated. Anything unclear — write to us."
    >
      <div className="mt-14 max-w-2xl space-y-12">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-2xl md:text-3xl">{s.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
