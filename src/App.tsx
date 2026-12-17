import { useLayoutEffect, useEffect, useState } from "react";
import { SmoothScroll, useLenis, ScrollTrigger } from "@/lib/smooth";
import Backdrop from "@/components/Backdrop";
import Nav from "@/components/Nav";
import SiteFooter from "@/components/SiteFooter";
import Hero from "@/sections/Hero";
import Marquee from "@/sections/Marquee";
import Bakes from "@/sections/Bakes";
import Stats from "@/sections/Stats";
import Builder from "@/sections/Builder";
import Gallery from "@/sections/Gallery";
import Reviews from "@/sections/Reviews";
import Classes from "@/sections/Classes";
import Faq from "@/sections/Faq";
import Visit from "@/sections/Visit";
import MenuPage from "@/sections/MenuPage";
import Intro, { introWanted } from "@/components/Intro";

function Page() {
  const lenis = useLenis();
  const [intro, setIntro] = useState(() => introWanted());
  if (!intro && !window.__cfIntroDone) window.__cfIntroDone = true;
  const [isMenu, setMenu] = useState(window.location.hash === "#menu");
  useEffect(() => {
    const on = () => {
      const m = window.location.hash === "#menu";
      setMenu(m);
      window.scrollTo(0, 0);
      setTimeout(() => { ScrollTrigger.refresh(); const h = window.location.hash; if (!m && h.length > 1) lenis?.scrollTo(h, { offset: -20, duration: 1.2 }); }, 350);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, [lenis]);
  useLayoutEffect(() => {
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      if (window.location.hash && lenis) lenis.scrollTo(window.location.hash, { immediate: true, offset: -20 });
    }, 400);
    window.addEventListener("load", () => ScrollTrigger.refresh());
    return () => clearTimeout(t);
  }, [lenis]);

  if (isMenu) return (<><Nav home={false} /><MenuPage /><SiteFooter /></>);
  return (
    <>
      {intro && <Intro onDone={() => setIntro(false)} />}
      <Backdrop />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Bakes />
        <Stats />
        <Builder />
        <Gallery />
        <Reviews />
        <Classes />
        <Faq />
        <Visit />
      </main>
      <SiteFooter />
    </>
  );
}

export default function App() { return <SmoothScroll><Page /></SmoothScroll>; }
