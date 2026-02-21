import { Phone, MapPin, Instagram, MessageCircle, Send, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const handleWhatsApp = () => {
  window.open("https://wa.me/5521967672012?text=Olá,%20gostaria%20de%20agendar%20uma%20sessão", "_blank");
  };

  return (
    <section id="contato" className="py-20 bg-[#e8e6df]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-center text-primary mb-4">
            FALE CONOSCO
          </h2>
          <p className="text-center text-foreground mb-12 max-w-2xl mx-auto">
            Entre em contato para agendar sua sessão ou tirar dúvidas sobre valores, técnicas e disponibilidade. Vamos encontrar o formato perfeito para o seu momento de cuidado.
          </p>
          
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3 p-4 bg-card rounded-lg">
                <Phone className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-primary">Telefone / WhatsApp</p>
                  <a href="https://wa.me/5521967672012" className="text-muted-foreground hover:text-accent transition-colors">
                    (21) 96767-2012
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-card rounded-lg">
                <Instagram className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-primary">Instagram</p>
                  <a href="https://www.instagram.com/_tatiana_massoterapeuta_?igsh=bms3c3dyMzNkemU0&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors">
                    @_tatiana_massoterapeuta_
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg">
              <h3 className="text-xl font-playfair font-semibold text-primary mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent" />
                Locais de Atendimento
              </h3>
              <div className="space-y-4">
                <div className="pl-7">
                  <p className="font-medium text-primary">Copacabana</p>
                  <p className="text-muted-foreground">Av. Nossa Senhora de Copacabana, 1133</p>
                  <p className="text-muted-foreground text-sm">Copacabana, Rio de Janeiro/RJ</p>
                </div>
                <div className="pl-7">
                  <p className="font-medium text-primary">Botafogo</p>
                  <p className="text-muted-foreground">Rua Teresa Guimarães, 185</p>
                  <p className="text-muted-foreground text-sm">Botafogo, Rio de Janeiro/RJ</p>
                </div>
                <div className="pl-7 pt-2 border-t border-accent/20">
                  <div className="flex items-start gap-2">
                    <Home className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="font-medium text-primary">Atendimento Domiciliar</p>
                      <p className="text-muted-foreground">Também atendo no conforto da sua casa</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button 
                onClick={handleWhatsApp}
                variant="default" 
                size="lg"
                className="flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Agendar via WhatsApp
              </Button>
              <Button 
                onClick={() => window.open("https://t.me/tatianaamaral", "_blank")}
                variant="outline" 
                size="lg"
                className="flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
                Telegram
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;