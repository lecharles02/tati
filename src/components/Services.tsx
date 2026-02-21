import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Wind, Dumbbell, Droplets, Activity } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Sparkles,
      title: "Massagem Relaxante",
      description: "Livre-se do estresse e mergulhe na serenidade. Uma massagem profunda que melhora a circulação e restaura o equilíbrio físico e mental."
    },
    {
      icon: Wind,
      title: "Massagem Thai (Alongamento Passivo)",
      description: "Alongamentos inspirados na tradição tailandesa para recuperar a flexibilidade, aliviar rigidez e liberar a energia do corpo."
    },
    {
      icon: Dumbbell,
      title: "Massagem Desportiva",
      description: "Ideal para quem pratica esportes. Acelera a recuperação muscular, previne lesões e melhora o desempenho físico."
    },
    {
      icon: Droplets,
      title: "Drenagem Linfática",
      description: "Técnica que elimina toxinas, reduz inchaço e proporciona uma sensação imediata de leveza e bem-estar."
    },
    {
      icon: Activity,
      title: "Massagem Modeladora",
      description: "Movimentos firmes e ritmados para remodelar contornos, melhorar a textura da pele e reduzir medidas de forma natural."
    }
    ,
    {
      icon: Activity,
      title: "Liberação Miofascial",
  description: "A liberação miofascial é uma terapia manual que utiliza pressão e alongamento para relaxar a fáscia, o tecido conjuntivo que reveste músculos, ossos e órgãos, aliviando dores e melhorando o movimento."
    }
  ];
  return <section id="servicos" className="py-20 bg-[#e8e6df]">
      <head>
        <title>Serviços de Massoterapia | Tatiana Amaral</title>
        <meta name="description" content="Conheça os serviços de massagem relaxante, drenagem linfática, thai, modeladora e desportiva no Rio de Janeiro." />
      </head>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-playfair font-bold text-center text-primary mb-4">
          Meus Serviços
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
          Técnicas profissionais de massagem terapêutica que cuidam de você por completo — corpo, mente e energia.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
          const Icon = service.icon;
          return <Card key={index} className="bg-card hover:shadow-lg transition-all duration-300 border-border/50">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                  <CardTitle className="font-playfair text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>;
        })}
        </div>
      </div>
    </section>;
};
export default Services;