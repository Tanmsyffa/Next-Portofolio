import Head from "next/head";
import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import GitHubActivity from "../components/GitHubActivity";
import Skills from "../components/Skills";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { personalInfo, education } from "../data/portfolioData";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  url: personalInfo.siteUrl,
  image: personalInfo.ogImage,
  jobTitle: personalInfo.role,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: education.institution,
  },
  sameAs: personalInfo.socials.map((s) => s.url),
};

export default function Home() {
  const pageTitle = `${personalInfo.name} - ${personalInfo.role}`;
  const pageDescription = `${personalInfo.name} - ${personalInfo.role}. ${personalInfo.bio}`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={personalInfo.siteUrl} />

        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={`${personalInfo.name} - Portofolio Web & Android Developer.`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={personalInfo.siteUrl} />
        <meta property="og:image" content={personalInfo.ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={`${personalInfo.name} - Portofolio Web & Android Developer.`} />
        <meta name="twitter:image" content={personalInfo.ogImage} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </Head>

      <div className="min-h-screen flex flex-col text-foreground">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-foreground focus:text-background focus:text-sm focus:font-medium"
        >
          Lewati ke konten utama
        </a>
        <Header />
        <main
          id="konten-utama"
          className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16"
        >
          <Hero />
          <About />
          <Projects />
          <GitHubActivity />
          <Skills />
          <Services />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
