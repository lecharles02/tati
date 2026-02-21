import { MapPin, Home } from "lucide-react";
// import heroSide from "@/assets/hero-side.jpg";

const Space = () => {
  return (
    <section id="localizacao" className="py-20 bg-[#e8e6df]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center">
            <div className="w-full max-w-2xl text-center">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-6">
                Localização e Atendimento
              </h2>
              <div className="space-y-6">
                <p className="text-foreground leading-relaxed">
                  Atendo em dois espaços acolhedores no Rio de Janeiro — Copacabana e Botafogo — planejados para receber você com privacidade e tranquilidade desde o primeiro instante.
                </p>
                <p className="text-foreground leading-relaxed">
                  Também ofereço atendimento domiciliar na Zona Sul e regiões próximas, levando toda a estrutura necessária para que você relaxe sem sair de casa.
                </p>
                
                <div className="grid gap-4 mt-8">
                  <div className="flex items-start gap-3 p-4 bg-card rounded-lg text-center flex-col items-center">
                    <MapPin className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-primary mb-1">Copacabana</p>
                      <p className="text-foreground">
                        Avenida Nossa Senhora de Copacabana, 1133
                      </p>
                      <p className="text-muted-foreground text-sm">
                        Copacabana, Rio de Janeiro/RJ
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-card rounded-lg">
                    <MapPin className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                    <div className="w-full text-center">
                      <p className="font-medium text-primary mb-1">Botafogo</p>
                      <p className="text-foreground">
                        Rua Teresa Guimarães, 185
                      </p>
                      <p className="text-muted-foreground text-sm">
                        Botafogo, Rio de Janeiro/RJ
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-card rounded-lg border-2 border-accent/20">
                  <Home className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-primary mb-1">Atendimento Domiciliar</p>
                    <p className="text-foreground">
                      Também atendo no conforto da sua casa. Entre em contato para agendar.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Imagem removida conforme solicitado */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Space;
