import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesIntro from "@/components/ServicesIntro";
import Portfolio from "@/components/Portfolio";
import AboutCTA from "@/components/AboutCTA";
import Team from "@/components/Team";
import OfferingPage from "@/components/OfferingPage";
import AboutPage from "@/components/AboutPage";
import ContactPage from "@/components/ContactPage";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <ServicesIntro />
      <Portfolio />
      <AboutCTA />
      <Team />
      <OfferingPage />
      <AboutPage />
      <ContactPage />
      <Footer />
    </div>
  );
}
