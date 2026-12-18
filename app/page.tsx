import { About } from "@/components/about";
import { ClientEffects } from "@/components/client-effects";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { SiteHeader } from "@/components/site-header";
import { TechMarquee } from "@/components/tech-marquee";

export default function Home() {
  return (
    <>
      <JsonLd />
      <div aria-hidden="true" className="scroll-progress" />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <TechMarquee />
        <About />
      </main>
      <ClientEffects />
    </>
  );
}
