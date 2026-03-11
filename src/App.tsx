import { Footer } from "./components/custom-components/footer"
import { Header } from "./components/custom-components/header"
import { HeroSection } from "./components/custom-components/hero-section"
import { LogoMarquee } from "./components/custom-components/logo-marquee"
import { OurServices } from "./components/custom-components/our-services"
import { OurTeam } from "./components/custom-components/our-team"
import { WhyChooseUs } from "./components/custom-components/why-choose-us"

export function App() {
  return (
    <>
      <div
        className="relative h-screen w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/truck-hero.jpg)" }}
      >
        <div className="absolute inset-0 bg-[#003145]/40" aria-hidden />
        <Header />
        <main className="relative z-10 flex h-full w-full items-stretch pt-[8rem]">
          <HeroSection />
        </main>
      </div>

      <LogoMarquee />

      <WhyChooseUs />

      <OurServices />

      <OurTeam />

      <Footer />
    </>
  )
}

export default App
