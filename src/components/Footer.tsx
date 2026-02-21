import { Instagram, MessageCircle, Send, MapPin, Clock } from "lucide-react";
const Footer = () => {
  return <footer className="text-primary-foreground py-12 bg-[#5a4a3a]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-playfair font-bold mb-2">Tatiana Amaral</h3>
            <p className="text-sm opacity-90 mb-4">Massagem terapêutica em Copacabana, Botafogo e atendimento domiciliar</p>
          </div>
          
          <div className="text-center md:text-left">
            <h4 className="font-semibold mb-3">Locais de Atendimento</h4>
            <div className="space-y-2 text-sm opacity-90">
              <div className="flex items-start gap-2 justify-center md:justify-start">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p>Copacabana: Av. N. Sra. de Copacabana, 1133</p>
                  <p>Botafogo: Rua Teresa Guimarães, 185</p>
                  <p className="mt-1">Atendimento domiciliar disponível</p>
                </div>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Clock className="w-4 h-4" />
                <span>Seg a Sáb: 9h às 20h</span>
              </div>
            </div>
          </div>

          <div className="text-center md:text-left">
            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="https://wa.me/5521967672012?text=Olá,%20gostaria%20de%20agendar%20uma%20sessão"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Conversar no WhatsApp"
              >
                <MessageCircle className="h-6 w-6" />
              </a>
              <a
                href="https://t.me/tatianaamaral"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Enviar mensagem no Telegram"
              >
                <Send className="h-6 w-6" />
              </a>
              <a
                href="https://www.instagram.com/_tatiana_massoterapeuta_?igsh=bms3c3dyMzNkemU0&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Perfil no Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-primary-foreground/20 text-center text-sm opacity-75">
          <p>© 2025 Tatiana Amaral - Massagem Terapêutica. Todos os direitos reservados. | Desenvolvido por <a href="#" className="underline hover:opacity-80">Charles</a></p>
        </div>
      </div>
    </footer>;
};
export default Footer;