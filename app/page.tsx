import Navbar from "@/components/navigation/Navbar";
import Hero from "@/components/hero/Hero";
import TrustBar from "@/components/sections/TrustBar";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Technology from "@/components/sections/Technology";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Doctor from "@/components/sections/Doctor";
import PatientJourney from "@/components/sections/PatientJourney";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <BeforeAfter />
        <Technology />
        <WhyChooseUs />
        <Doctor />
        <PatientJourney />
        <Testimonials />
        <Gallery />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
