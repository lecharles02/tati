import { Button } from "@/components/ui/button";

const CTAFinal = () => {
  const handleWhatsApp = () => {
  window.open("https://wa.me/5521967672012?text=Olá,%20gostaria%20de%20agendar%20uma%20sessão", "_blank");
  };

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold mb-8">
          Seu corpo merece esse cuidado.
        </h2>
        <Button
          onClick={handleWhatsApp}
          variant="secondary"
          size="lg"
          className="text-base font-bold uppercase px-8 py-6 h-auto"
        >
          Agendar agora
        </Button>
      </div>
    </section>
  );
};

export default CTAFinal;
