import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Blog = () => {
  const navigate = useNavigate();
  
  const articles = [{
    title: "Benefícios da Massagem Relaxante para o Estresse Diário em Copacabana",
    description: "Descubra como a massagem relaxante pode transformar sua rotina e combater o estresse do dia a dia.",
    slug: "beneficios-massagem-relaxante-copacabana"
  }, {
    title: "Drenagem Linfática: O Aliado do Corpo no Calor Carioca",
    description: "Entenda como a drenagem linfática ajuda a eliminar toxinas e traz leveza, especialmente no clima do Rio.",
    slug: "drenagem-linfatica-rio-janeiro"
  }];
  return <section id="blog" className="py-20 bg-[#e8e6df]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-center text-primary mb-4">
            Meu Blog de Bem-Estar
          </h2>
          <p className="text-center text-muted-foreground mb-4 max-w-3xl mx-auto">
            Conteúdos sobre massagem, autocuidado e qualidade de vida.
          </p>
          <p className="text-center text-foreground mb-12 max-w-3xl mx-auto">
            Aqui compartilho experiências da prática profissional: orientações sobre massagem terapêutica, relaxamento e hábitos saudáveis para quem vive o ritmo intenso do Rio de Janeiro. 
            Os textos são curtos, leves e úteis — ideais para quem busca melhorar o corpo e a mente no dia a dia. 
            Atualizado quinzenalmente com temas como benefícios da massagem, autocuidado e bem-estar.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 max-w-4xl mx-auto">
            {articles.map((article, index) => (
              <Card 
                key={index} 
                className="bg-card hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => navigate(`/blog/${article.slug}`)}
              >
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="font-playfair text-lg text-center">{article.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-muted-foreground mb-4">
                    {article.description}
                  </CardDescription>
                  <Button variant="outline" size="sm" onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/blog/${article.slug}`);
                  }}>
                    Ler artigo
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button variant="default" size="lg" onClick={() => navigate('/blog')}>
              Ver todos os artigos
            </Button>
          </div>
        </div>
      </div>
    </section>;
};
export default Blog;