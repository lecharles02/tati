import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BlogList = () => {
  const navigate = useNavigate();
  
  const articles = [
    {
      title: "Benefícios da Massagem Relaxante para o Estresse Diário em Copacabana",
      description: "Descubra como a massagem relaxante pode transformar sua rotina e combater o estresse do dia a dia.",
      slug: "beneficios-massagem-relaxante-copacabana",
      excerpt: "O estresse é o mal do século XXI, especialmente na vida urbana do Rio de Janeiro. Conheça como a massagem relaxante pode ser sua aliada."
    },
    {
      title: "Drenagem Linfática: O Aliado do Corpo no Calor Carioca",
      description: "Entenda como a drenagem linfática ajuda a eliminar toxinas e traz leveza, especialmente no clima do Rio.",
      slug: "drenagem-linfatica-rio-janeiro",
      excerpt: "No calor intenso do Rio, a retenção de líquidos e o inchaço são queixas comuns. A drenagem linfática é a solução natural e eficaz."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <head>
          <title>Blog | Tatiana Amaral Massoterapia</title>
          <meta name="description" content="Conteúdos sobre massagem terapêutica, drenagem linfática e bem-estar no Rio de Janeiro." />
        </head>
        <section className="py-20 bg-[#e8e6df]">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="mb-6">
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/')}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Voltar ao site
                </Button>
              </div>
              <h1 className="text-4xl md:text-5xl font-playfair font-bold text-center text-primary mb-6">
                Blog de Bem-Estar
              </h1>
              <p className="text-center text-muted-foreground mb-4 max-w-3xl mx-auto text-lg">
                Conteúdos sobre massagem, autocuidado e qualidade de vida no Rio de Janeiro
              </p>
              <p className="text-center text-foreground mb-16 max-w-3xl mx-auto">
                Artigos e dicas sobre massagem terapêutica, relaxamento e hábitos saudáveis vivenciados nos atendimentos em Copacabana, Botafogo e domiciliares. 
                Textos leves e úteis — ideais para quem busca melhorar o corpo e a mente no dia a dia.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {articles.map((article, index) => (
                  <Card 
                    key={index} 
                    className="bg-card hover:shadow-lg transition-all duration-300 cursor-pointer"
                    onClick={() => navigate(`/blog/${article.slug}`)}
                  >
                    <CardHeader className="pb-4">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                        <BookOpen className="w-8 h-8 text-accent" />
                      </div>
                      <CardTitle className="font-playfair text-xl text-center mb-2">
                        {article.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <CardDescription className="text-muted-foreground mb-4">
                        {article.excerpt}
                      </CardDescription>
                      <Button 
                        variant="default" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/blog/${article.slug}`);
                        }}
                      >
                        Ler artigo completo
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BlogList;
