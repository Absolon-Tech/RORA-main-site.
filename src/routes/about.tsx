import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import story from "@/assets/section-5.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About RORA — Structured tailoring, lived in" },
      {
        name: "description",
        content:
          "RORA makes structured womenswear for the woman who dresses for herself first — considered construction, warm neutrals, no occasion required.",
      },
      { property: "og:title", content: "About RORA" },
      {
        property: "og:description",
        content: "Structured womenswear for the woman who dresses for herself first.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell
      eyebrow="The house"
      title="Clothes with a spine, worn softly."
      intro="RORA began with one frustration: tailoring that only worked between nine and five. We wanted structure you could take to dinner, to a friend's sofa, to nothing in particular."
    >
      <div className="mt-14 overflow-hidden bg-secondary">
        <img
          src={story}
          alt="Two women in tailored suits reading Grazia and Filmfare magazines against an orange shutter"
          width={1920}
          height={2558}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>
      <div className="mt-14 grid max-w-4xl gap-10 md:grid-cols-2">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Every piece is developed in small runs with mills we know by name. We cut for
          shape rather than season, in a palette of warm creams, espresso and oxblood
          that carries from one year into the next.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          RORA is pre-launch. What exists now is the first edit — three pieces we would
          wear every week. Everything after that will be built the same way: slowly, and
          only when it earns its place.
        </p>
      </div>
    </PageShell>
  );
}
