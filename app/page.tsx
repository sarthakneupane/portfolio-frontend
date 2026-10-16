import { AboutIntro } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CreativeWork } from "@/components/CreativeWork";
import { Hero } from "@/components/Hero";
import { ImageSlot } from "@/components/ImageSlot";
import { Marquee } from "@/components/Marquee";
import { NotesList } from "@/components/Notes";
import { Philosophy } from "@/components/Philosophy";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { TechStack } from "@/components/TechStack";
import { TravelTeaser } from "@/components/TravelJournal";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero portrait={<ImageSlot image={site.portrait} sizes="(min-width: 768px) 34vw, 70vw" priority />} />
      <AboutIntro />
      <Services />
      <Marquee />
      <Projects />
      <CreativeWork />
      <TravelTeaser />
      <TechStack />
      <Philosophy />
      <NotesList />
      <Contact />
    </>
  );
}
