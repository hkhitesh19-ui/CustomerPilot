import { About } from "@/components/About";
import { CallBand } from "@/components/CallBand";
import { Customers } from "@/components/Customers";
import { FloatingActions } from "@/components/FloatingActions";
import { Hero } from "@/components/Hero";
import { Plans } from "@/components/Plans";
import { Process } from "@/components/Process";
import { ProjectCta } from "@/components/ProjectCta";
import { RecentWork } from "@/components/RecentWork";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Stats } from "@/components/Stats";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Stats />
        <RecentWork />
        <CallBand />
        <Process />
        <Plans />
        <Customers />
        <ProjectCta />
      </main>
      <SiteFooter />
      <FloatingActions />
    </>
  );
}
