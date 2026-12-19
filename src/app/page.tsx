import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/animations/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main>
        <Hero />
        <About />
      </main>
      <Footer />
    </>
  );
}
