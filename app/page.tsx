import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import SiteCreation from "./components/SiteCreation";
import Faq from "./components/Faq";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import ReadingProgress from "./components/ReadingProgress";
import { SITE_URL } from "./lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Matheus Fellipe Fernandes Lima",
      url: SITE_URL,
      jobTitle: "Desenvolvedor Backend",
      email: "mailto:thetteu3@gmail.com",
      knowsAbout: [
        "Java",
        "Spring Boot",
        "APIs REST",
        "Next.js",
        "TypeScript",
        "React",
        "SQL",
        "MongoDB",
        "Criação de sites",
      ],
      sameAs: [
        "https://github.com/mthlima13",
        "https://linkedin.com/in/matheus-lima-full/",
      ],
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#servico-sites`,
      name: "Criação de Sites",
      description:
        "Criação de sites modernos, rápidos e responsivos: landing pages, portfólios, sites institucionais e páginas de apresentação pessoal.",
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: { "@type": "Country", name: "Brasil" },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: "https://wa.me/5531984009901",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Matheus Fellipe",
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function Home() {
  return (
    <div id="inicio" className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <ReadingProgress />
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <SiteCreation />
        <Faq />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
