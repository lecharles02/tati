import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Space from "@/components/Space";
import Gallery from "@/components/Gallery";
import Blog from "@/components/Blog";

import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import CTAFinal from "@/components/CTAFinal";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <h1 className="sr-only">Massoterapeuta em Copacabana RJ | Tatiana Amaral</h1>
        <Hero />
        <section>
          <Services />
        </section>
        <section>
          <About />
        </section>
        <section>
          <Gallery />
        </section>
        <section>
          <Space />
        </section>
        <section>
          <Blog />
        </section>
        <section>
          <Testimonials />
        </section>
        <section>
          <FAQ />
        </section>
        <section>
          <Contact />
        </section>
        <section>
          <CTAFinal />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
