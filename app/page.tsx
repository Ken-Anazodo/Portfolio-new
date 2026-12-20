import { About } from "@/components/sections/home/About";
import { Capabilities } from "@/components/sections/home/Capabilities";
import { Hero } from "@/components/sections/home/Hero";
import { HowIWork } from "@/components/sections/home/HowIWork";
import { Intro } from "@/components/sections/home/Intro";
import { SelectedWork } from "@/components/sections/home/SelectedWork";

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <HowIWork />
      <Capabilities />
      <SelectedWork />
      <About />
    </main>
  );
}
