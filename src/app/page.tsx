import { About } from "../components/about";
import { Brands } from "../components/brands";
import { Contact } from "../components/contact";
import { Header } from "../components/header";
import { Hero } from "../components/hero";
import { Marquee } from "../components/marquee";
import { Services } from "../components/services";
import { Work } from "../components/work";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="bands">
          <Marquee words={["Graphic Design", "Photography", "Photo Editing", "Visual Content", "Branding"]} />
          <Marquee alt speed={2} words={["Posters", "Portraits", "Events", "Social Media", "Retouching", "Flyers"]} />
        </div>
        <About />
        <Services />
        <Work />
        <Brands />
        <Contact />
      </main>
    </>
  );
}
