import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact RORA — Get in touch" },
      {
        name: "description",
        content:
          "Questions, press or stockist enquiries — reach the RORA studio, or join the list to hear first when the collection launches.",
      },
      { property: "og:title", content: "Contact RORA" },
      {
        property: "og:description",
        content: "Reach the RORA studio or join the pre-launch list.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <PageShell
      eyebrow="Say hello"
      title="Get in touch."
      intro="For press, stockist enquiries or anything else — we read everything ourselves."
    >
      <div className="mt-14 grid max-w-4xl gap-14 md:grid-cols-2">
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          {[
            { id: "name", label: "Name", type: "text" },
            { id: "email", label: "Email", type: "email" },
          ].map((f) => (
            <div key={f.id}>
              <label htmlFor={f.id} className="label-caps text-muted-foreground">
                {f.label}
              </label>
              <input
                id={f.id}
                type={f.type}
                required
                className="mt-3 w-full border-b border-input bg-transparent pb-3 text-sm outline-none focus:border-accent"
              />
            </div>
          ))}
          <div>
            <label htmlFor="message" className="label-caps text-muted-foreground">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              className="mt-3 w-full resize-none border-b border-input bg-transparent pb-3 text-sm outline-none focus:border-accent"
            />
          </div>
          <button type="submit" className="btn-ink">
            Send
          </button>
        </form>
        <div className="space-y-8 text-sm">
          <div>
            <p className="label-caps text-muted-foreground">Studio</p>
            <p className="mt-3">hello@rora.com</p>
          </div>
          <div>
            <p className="label-caps text-muted-foreground">Press</p>
            <p className="mt-3">press@rora.com</p>
          </div>
          <div>
            <p className="label-caps text-muted-foreground">Hours</p>
            <p className="mt-3 text-muted-foreground">Mon–Fri, 9–17 GMT</p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
