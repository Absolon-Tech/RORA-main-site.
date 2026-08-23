import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1" data-nav-tone="light">
        <section className="mx-auto max-w-[1400px] px-6 pb-20 pt-32 md:px-12 md:pb-32 md:pt-40">
          <p className="label-caps text-muted-foreground">{eyebrow}</p>
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] md:text-6xl">{title}</h1>
          {intro && (
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
              {intro}
            </p>
          )}
          {children}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
