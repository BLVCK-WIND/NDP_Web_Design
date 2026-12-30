import { Contact } from "@/components/contact";
import { SiteHeader } from "@/components/header/site-header";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { Projects } from "@/components/projects";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Projects />
        <Process />
        <Contact />
      </main>
    </>
  );
}
