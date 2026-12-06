import { Hero } from "@/components/hero/hero";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Marquee } from "@/components/sections/marquee";
import { Impact } from "@/components/sections/impact";
import { Playground } from "@/components/sections/playground";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <Hero />
      <Marquee />
      <About />
      <Impact />
      <Skills />
      <Experience />
      <Projects />
      <Playground />
      <Education />
      <Contact />
    </main>
  );
}
