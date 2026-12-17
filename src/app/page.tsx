import { Axes } from "@/components/axes";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { InnovationEnvironments } from "@/components/innovation-environments";
import { ResultsCarousel } from "@/components/results-carousel";
import { ProgramAbout } from "@/components/program-about";
import { impact } from "@/content/impact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <div className="home-opening">
          <Hero />
          <ResultsCarousel metrics={impact.metrics} period={impact.period} />
        </div>
        <ProgramAbout />
        <Axes />
        <InnovationEnvironments />
      </main>
      <Footer />
    </>
  );
}
