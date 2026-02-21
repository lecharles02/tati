import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import blogImage from "@/assets/blog-relaxante-new.jpg";

const BlogPost1 = () => {
  const navigate = useNavigate();
  
  const handleWhatsApp = () => {
  window.open("https://wa.me/5521967672012?text=Olá,%20gostaria%20de%20agendar%20uma%20sessão", "_blank");
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <head>
          <title>Benefícios da Massagem Relaxante | Blog Tatiana Amaral</title>
          <meta name="description" content="Descubra como a massagem relaxante pode transformar sua rotina e combater o estresse do dia a dia em Copacabana." />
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
                Benefícios da Massagem Relaxante para o Estresse Diário em Copacabana
              </h1>

              <div className="mb-8">
                <img 
                  src={blogImage} 
                  alt="Massagem relaxante em Copacabana" 
                  className="w-full h-auto rounded-lg shadow-md max-h-[600px] object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="prose prose-lg max-w-none text-foreground space-y-6">
                <p className="text-lg leading-relaxed">
                  O estresse é o mal do século XXI, especialmente para quem vive na intensidade urbana do Rio de Janeiro. 
                  Entre o trânsito, o trabalho e as demandas diárias, nosso corpo acumula tensões que podem gerar desde dores 
                  musculares até problemas de saúde mais sérios.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-primary mt-8 mb-4">
                  O Que É a Massagem Relaxante?
                </h2>
                <p className="leading-relaxed">
                  A massagem relaxante é uma técnica manual que combina movimentos suaves e rítmicos, aplicados com pressão 
                  moderada em todo o corpo. Seu principal objetivo é aliviar a tensão muscular, promover o relaxamento 
                  profundo e restabelecer o equilíbrio físico e mental.
                </p>
                <p className="leading-relaxed">
                  Diferente de outras modalidades mais específicas, a massagem relaxante foca na experiência sensorial 
                  completa — do ambiente tranquilo à música suave, tudo é pensado para proporcionar bem-estar.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-primary mt-8 mb-4">
                  Principais Benefícios
                </h2>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    <strong>Redução do Estresse e Ansiedade:</strong> A massagem estimula a liberação de endorfinas, 
                    hormônios responsáveis pela sensação de bem-estar, ao mesmo tempo que reduz os níveis de cortisol, 
                    o hormônio do estresse.
                  </li>
                  <li>
                    <strong>Melhora da Qualidade do Sono:</strong> Ao relaxar a musculatura e acalmar a mente, a massagem 
                    favorece um sono mais profundo e reparador.
                  </li>
                  <li>
                    <strong>Alívio de Tensões Musculares:</strong> Ideal para quem passa longas horas sentado ou em 
                    posições inadequadas, a massagem desfaz nós musculares e melhora a postura.
                  </li>
                  <li>
                    <strong>Estímulo à Circulação Sanguínea:</strong> Os movimentos da massagem melhoram o fluxo 
                    sanguíneo, o que contribui para a oxigenação dos tecidos e a eliminação de toxinas.
                  </li>
                  <li>
                    <strong>Fortalecimento do Sistema Imunológico:</strong> Estudos indicam que a redução do estresse 
                    contribui para o fortalecimento das defesas do organismo.
                  </li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-primary mt-8 mb-4">
                  Massagem Relaxante em Copacabana
                </h2>
                <p className="leading-relaxed">
                  Em Copacabana, onde o ritmo acelerado faz parte do dia a dia, reservar um momento para cuidar de si 
                  é essencial. Meu espaço foi criado justamente para oferecer esse refúgio — um ambiente acolhedor, 
                  discreto e preparado para que você desconecte do mundo externo e reconecte consigo mesmo.
                </p>
                <p className="leading-relaxed">
                  Atendo tanto em meu consultório em <a href="/localizacao" className="text-accent hover:underline">Copacabana quanto em Botafogo</a>, 
                  além de oferecer atendimento domiciliar para sua maior comodidade.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-primary mt-8 mb-4">
                  Quando Fazer uma Massagem Relaxante?
                </h2>
                <p className="leading-relaxed">
                  Não é preciso esperar estar sobrecarregado para agendar uma sessão. A massagem relaxante funciona tanto 
                  como tratamento quanto como prevenção. Recomendo sessões regulares — semanais ou quinzenais — para 
                  manter o equilíbrio e evitar que o estresse acumulado se transforme em problema.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-primary mt-8 mb-4">
                  Massagem Relaxante Não É Luxo, É Autocuidado
                </h2>
                <p className="leading-relaxed">
                  Muitas pessoas ainda veem a massagem como um luxo ocasional. Na verdade, ela é uma forma de 
                  autocuidado essencial, especialmente em tempos de alta demanda mental e física. Cuidar de si não é 
                  egoísmo — é investimento na sua saúde, produtividade e bem-estar.
                </p>
                <p className="leading-relaxed">
                  Se você está em Copacabana, Botafogo ou região, venha conhecer como uma sessão de massagem relaxante 
                  pode transformar seu dia. Seu corpo agradece, sua mente descansa.
                </p>
              </div>

              <div className="mt-12 p-8 bg-primary text-primary-foreground rounded-lg text-center">
                <h3 className="text-2xl font-playfair font-bold mb-4">
                  Seu corpo merece esse cuidado
                </h3>
                <p className="mb-6">
                  Agende sua sessão de massagem relaxante e experimente o alívio que você precisa.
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
                  Publicado em 15 de março de 2025 | Por Tatiana Amaral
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

export default BlogPost1;
