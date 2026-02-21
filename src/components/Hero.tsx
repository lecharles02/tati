import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-massage.jpg";
import heroSide from "@/assets/hero.png";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contato");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Sala de massagem serena com velas e ambiente acolhedor"
          className="w-full h-full object-cover"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-soft-brown/90 via-soft-brown/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-white mb-6 leading-tight">
            Massagem Terapêutica no Rio de Janeiro
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-8 font-light">
            Atendimento acolhedor em Copacabana, Botafogo e também no conforto da sua casa. Alivie tensões, reduza o estresse e restaure seu bem-estar com técnicas personalizadas.
          </p>
          <Button 
            variant="hero"
            size="lg"
            className="text-base font-bold text-white px-8 py-6 h-auto"
            asChild
          >
            <a
              href="https://wa.me/5521967672012?text=Olá,%20gostaria%20de%20agendar%20uma%20sessão"
              target="_blank"
              rel="noopener noreferrer"
            >
              AGENDAR SESSÃO
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;