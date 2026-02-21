import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import blogImage from "@/assets/blog-drenagem-new.jpg";

const BlogPost2 = () => {
  const navigate = useNavigate();
  
  const handleWhatsApp = () => {
  window.open("https://wa.me/5521967672012?text=Olá,%20gostaria%20de%20agendar%20uma%20sessão", "_blank");
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <head>
          <title>Drenagem Linfática: O Aliado do Corpo | Blog Tatiana Amaral</title>
          <meta name="description" content="Entenda como a drenagem linfática ajuda a eliminar toxinas e traz leveza, especialmente no clima do Rio." />
        </head>
        <article className="py-20 bg-[#e8e6df]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <Button 
                  variant="ghost" 
                  onClick={() => navigate(-1)}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Voltar
                </Button>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-primary mb-6">
                Drenagem Linfática: O Aliado do Corpo no Calor Carioca
              </h1>

              <div className="mb-8">
                <img 
                  src={blogImage} 
                  alt="Drenagem linfática no Rio de Janeiro" 
                  className="w-full h-auto rounded-lg shadow-md max-h-[600px] object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="prose prose-lg max-w-none text-foreground space-y-6">
                <p className="text-lg leading-relaxed">
                  No calor intenso do Rio de Janeiro, é comum sentir pernas inchadas, sensação de peso e retenção de 
                  líquidos. Essas queixas, especialmente frequentes no verão carioca, podem ser aliviadas de forma 
                  natural e eficaz com a drenagem linfática.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-primary mt-8 mb-4">
                  O Que É a Drenagem Linfática?
                </h2>
                <p className="leading-relaxed">
                  A drenagem linfática é uma técnica de massagem suave e ritmada que estimula o sistema linfático, 
                  responsável pela eliminação de toxinas, excesso de líquidos e resíduos metabólicos do organismo. 
                  Diferente de outras massagens, seus movimentos são lentos e precisos, seguindo o fluxo natural da linfa.
                </p>
                <p className="leading-relaxed">
                  O objetivo é facilitar o transporte da linfa pelos vasos linfáticos, ajudando o corpo a eliminar o 
                  que não precisa e melhorando a circulação de forma geral.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-primary mt-8 mb-4">
                  Principais Benefícios da Drenagem Linfática
                </h2>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    <strong>Redução de Inchaços e Retenção de Líquidos:</strong> Ideal para quem sofre com pernas 
                    inchadas, especialmente no calor ou após longas horas em pé.
                  </li>
                  <li>
                    <strong>Desintoxicação Natural:</strong> Auxilia o corpo a eliminar toxinas acumuladas, o que 
                    reflete em uma pele mais saudável e luminosa.
                  </li>
                  <li>
                    <strong>Melhora da Circulação:</strong> Estimula o retorno venoso, prevenindo varizes e melhorando 
                    a oxigenação dos tecidos.
                  </li>
                  <li>
                    <strong>Alívio de Sensação de Peso:</strong> Perfeita para quem sente as pernas pesadas ao fim do 
                    dia ou após viagens longas.
                  </li>
                  <li>
                    <strong>Fortalecimento do Sistema Imunológico:</strong> Como o sistema linfático faz parte da 
                    defesa do organismo, sua estimulação ajuda a fortalecer a imunidade.
                  </li>
                  <li>
                    <strong>Redução de Celulite:</strong> Embora não seja uma solução milagrosa, a drenagem contribui 
                    para melhorar a aparência da pele ao reduzir a retenção de líquidos e melhorar a circulação.
                  </li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-primary mt-8 mb-4">
                  Drenagem Linfática e o Clima do Rio
                </h2>
                <p className="leading-relaxed">
                  O calor e a umidade do Rio de Janeiro favorecem a dilatação dos vasos sanguíneos, o que pode 
                  intensificar a retenção de líquidos e a sensação de inchaço. Por isso, a drenagem linfática é 
                  especialmente indicada para quem vive na cidade — seja de forma preventiva ou como tratamento.
                </p>
                <p className="leading-relaxed">
                  Além disso, para quem pratica atividades físicas ou passa muito tempo exposto ao sol e ao calor, 
                  a drenagem ajuda na recuperação muscular e na eliminação de resíduos do esforço físico.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-primary mt-8 mb-4">
                  Quando Fazer Drenagem Linfática?
                </h2>
                <p className="leading-relaxed">
                  A drenagem linfática pode ser feita regularmente como parte de uma rotina de autocuidado, ou em 
                  situações específicas como:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Pós-operatório (sempre com liberação médica)</li>
                  <li>Pré e pós-viagens longas</li>
                  <li>Durante o verão ou períodos de calor intenso</li>
                  <li>Em tratamentos estéticos complementares</li>
                  <li>Para alívio de sintomas de má circulação</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-primary mt-8 mb-4">
                  Drenagem Linfática em Copacabana e Botafogo
                </h2>
                <p className="leading-relaxed">
                  Atendo em dois espaços no Rio de Janeiro — <a href="/localizacao" className="text-accent hover:underline">em Copacabana e em Botafogo</a> — 
                  ambientes preparados para oferecer conforto e privacidade durante sua sessão. Também realizo atendimento 
                  domiciliar para sua maior comodidade.
                </p>
                <p className="leading-relaxed">
                  As sessões são personalizadas de acordo com suas necessidades, seja para tratamento estético, alívio 
                  de sintomas ou simplesmente para proporcionar bem-estar e leveza ao corpo.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-primary mt-8 mb-4">
                  Drenagem Linfática É Autocuidado
                </h2>
                <p className="leading-relaxed">
                  Mais do que uma técnica estética, a drenagem linfática é uma forma de cuidar da sua saúde de dentro 
                  para fora. No ritmo acelerado do Rio, reservar um tempo para aliviar o corpo e desintoxicar o organismo 
                  é essencial para manter o equilíbrio físico e mental.
                </p>
                <p className="leading-relaxed">
                  Se você sente inchaço, peso nas pernas ou simplesmente quer prevenir esses desconfortos, a drenagem 
                  linfática pode ser exatamente o que você precisa. Agende sua sessão e sinta a diferença.
                </p>
              </div>

              <div className="mt-12 p-8 bg-primary text-primary-foreground rounded-lg text-center">
                <h3 className="text-2xl font-playfair font-bold mb-4">
                  Experimente a leveza da drenagem linfática
                </h3>
                <p className="mb-6">
                  Agende sua sessão e sinta seu corpo mais leve e saudável.
                </p>
                <Button 
                  onClick={handleWhatsApp}
                  variant="secondary"
                  size="lg"
                >
                  Agendar sessão agora
                </Button>
              </div>

              <div className="mt-8 pt-8 border-t border-primary/20">
                <p className="text-sm text-muted-foreground">
                  Publicado em 30 de março de 2025 | Por Tatiana Amaral
                </p>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost2;
