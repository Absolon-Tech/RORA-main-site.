import { Instagram, Mail } from "lucide-react";
import footerBg from "@/assets/footer-bg.jpg";

export function SiteFooter() {
  return (
    <footer data-nav-tone="dark" className="text-ivory">
      {/* Tagline banner — "It's RORA o'clock" is baked into the image itself.
          Rendered at its own aspect ratio (not a CSS background) so the text
          is never cropped or rescaled into the content below it. */}
      <img
        src={footerBg}
        alt="It&rsquo;s RORA o&rsquo;clock"
        width={1600}
        height={533}
        className="block w-full h-auto"
      />

      {/* Info band */}
      <div className="bg-java px-6 pb-10 pt-10 md:px-12 md:pt-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="label-caps">Structured &middot; Bold &middot; Yours</p>
            <p className="label-caps text-ivory/70">Pune — Shipping Nationwide</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="https://instagram.com/wearrora"
              target="_blank"
              rel="noreferrer noopener"
              className="label-caps link-underline inline-flex items-center gap-2"
            >
              <Instagram className="size-4" strokeWidth={1.5} aria-hidden="true" />
              Instagram
            </a>
            <a
              href="mailto:contact@therora.in"
              className="label-caps link-underline inline-flex items-center gap-2"
            >
              <Mail className="size-4" strokeWidth={1.5} aria-hidden="true" />
              contact@therora.in
            </a>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-ivory/15 pt-6 text-xs">
          <p className="text-ivory/70">
            © {new Date().getFullYear()} RORA. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="label-caps link-underline"
          >
            Back to top &uarr;
          </button>
        </div>
      </div>
    </footer>
  );
}
