import { About } from "@/components/sections/home/About";
import { Capabilities } from "@/components/sections/home/Capabilities";
import { Contact } from "@/components/sections/home/Contact";
import { Hero } from "@/components/sections/home/Hero";
import { HowIWork } from "@/components/sections/home/HowIWork";
import { Imprint } from "@/components/sections/home/Imprint";
import { Intro } from "@/components/sections/home/Intro";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { WorkingTogether } from "@/components/sections/home/WorkingTogether";

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <HowIWork />
      <Capabilities />
      <SelectedWork />
      <About />
      <WorkingTogether />
      <Imprint />
      <Contact />
    </main>
  );
}
