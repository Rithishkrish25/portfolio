
import Navbar from "@/components/Navbar";
import PremiumHero from "@/components/PremiumHero";
import SkillsMarquee from "@/components/SkillsMarquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Awards from "@/components/Awards";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { CERTIFICATIONS } from "@/data/certifications";

export default function Home() {
  /* Hide the Certifications section and its nav links when every entry is a placeholder */
  const hasRealCerts = CERTIFICATIONS.some((c) => !c.placeholder);

  return (
    <>
      <Navbar showCertifications={hasRealCerts} />
      <main id="main-content">
        <PremiumHero />
        <SkillsMarquee />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Experience />
        <Awards />
        {hasRealCerts && <Certifications />}
        <Contact />
      </main>
      <Footer showCertifications={hasRealCerts} />
    </>
  );
}
