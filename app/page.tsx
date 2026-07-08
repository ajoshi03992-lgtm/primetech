import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Industries from "@/components/home/Industries";
import WhyPrimeTech from "@/components/home/WhyPrimeTech";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";
import Footer from "@/components/common/Footer";
import Contact from "@/components/home/Contact";


export default function Home() {
  return (
    <div
      className="relative bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2000')",
      }}
    >
      <div className="absolute inset-0 bg-black/85"></div>

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Services />
        <Industries />
        <WhyPrimeTech />
        <Process />
        <Testimonials />
        <CTA />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}