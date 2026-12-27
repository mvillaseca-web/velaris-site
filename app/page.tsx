import { Contact } from "@/components/contact";
import { Development } from "@/components/development";
import { Hero } from "@/components/hero";
import { Method } from "@/components/method";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Development />
        <Method />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
