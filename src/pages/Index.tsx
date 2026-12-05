import {
  SiteHeader,
  Hero,
  Experience,
  Projects,
  Skills,
  Education,
  Contact,
  SiteFooter,
} from "@/components/Site";

const Index = () => (
  <>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main">
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </main>
    <SiteFooter />
  </>
);

export default Index;
