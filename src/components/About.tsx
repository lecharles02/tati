import aboutSide from "@/assets/hero.jpg";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-cream">
      <head>
        <title>Sobre Tatiana Amaral | Massoterapeuta RJ</title>
        <meta name="description" content="Conheça a trajetória, formação e especialização de Tatiana Amaral, massoterapeuta no Rio de Janeiro." />
      </head>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center md:justify-start order-2 md:order-1">
              <img
                src={aboutSide}
                alt="Tatiana Amaral, massoterapeuta profissional"
                className="w-full max-w-xs h-auto rounded-lg shadow-lg object-cover md:max-w-sm"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-3">
                Sobre Mim
              </h2>
              <h3 className="text-xl font-medium text-primary/80 mb-6">
                Tatiana Amaral, massoterapeuta e especialista em massagem terapêutica no Rio de Janeiro.
              </h3>
              
              {/* Formação */}
              <div className="mb-6 p-4 bg-white/50 rounded-lg">
                <div className="text-lg font-semibold text-primary mb-3">
                  Formada pela instituição SENAC RJ
                </div>
                <ul className="space-y-2 text-sm text-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Especializada em técnicas terapêuticas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Atendimento a atletas de alta performance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Atendimento a gestantes e idosos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Atendimento em pós cirúrgico</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4 text-foreground leading-relaxed">
                <p>
                  Sou massoterapeuta formada pelo Senac, com mais de 3 anos de experiência ajudando pessoas a recuperarem o equilíbrio físico e emocional por meio do toque terapêutico.
                </p>
                <p>
                  Atendo em consultórios em Copacabana e Botafogo e realizo sessões domiciliares em toda a Zona Sul do Rio, adaptando cada técnica à sua rotina e necessidade.
                </p>
                <p>
                  Acredito que o corpo fala — e o toque consciente é o primeiro passo para aliviar tensões e devolver leveza.
                </p>
                <p className="font-medium text-primary">
                  Minha missão é proporcionar uma experiência genuína de cuidado, acolhimento e presença, unindo técnica, empatia e ambiente tranquilo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;