import { Nav } from "@/components/sites/spector/Nav";
import { Hero } from "@/components/sites/spector/Hero";
import { FeaturedProjects } from "@/components/sites/spector/FeaturedProjects";
import { Clients } from "@/components/sites/spector/Clients";
import { Services } from "@/components/sites/spector/Services";
import { Recognition } from "@/components/sites/spector/Recognition";
import { Showreel } from "@/components/sites/spector/Showreel";
import { Process } from "@/components/sites/spector/Process";
import { Expertise } from "@/components/sites/spector/Expertise";
import { Testimonials } from "@/components/sites/spector/Testimonials";
import { ClientStory } from "@/components/sites/spector/ClientStory";
import { Pricing } from "@/components/sites/spector/Pricing";
import { Team } from "@/components/sites/spector/Team";
import { Faq } from "@/components/sites/spector/Faq";
import { SiteFooter } from "@/components/sites/spector/SiteFooter";
import { ScrollObserver } from "@/components/sites/spector/motion";
import "./spector-ref.css";

export default function Home() {
  return (
    <div className="sp-root">
      <ScrollObserver />
      <Nav />
      <main>
        <Hero />
        <FeaturedProjects />
        <Clients />
        <Services />
        <Recognition />
        <Showreel />
        <Process />
        <Expertise />
        <Testimonials />
        <ClientStory />
        <Pricing />
        <Team />
        <Faq />
      </main>
      <SiteFooter />
    </div>
  );
}
