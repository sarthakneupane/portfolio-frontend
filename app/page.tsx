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
import { getSite } from "@/lib/api";

export default async function Home() {
  const { site, copy } = await getSite();
  return (
    <>
      <Hero
        portrait={<ImageSlot image={site.portrait} sizes="(min-width: 768px) 34vw, 70vw" priority />}
        name={site.name}
        copy={copy.hero}
      />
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
