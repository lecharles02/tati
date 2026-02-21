import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      text: "Ambiente tranquilo e atendimento impecável. Saí completamente renovada.",
      author: "Maria Silva"
    },
    {
      text: "A Tatiana tem um toque único, que realmente faz a diferença. Recomendo de olhos fechados!",
      author: "Ana Paula Costa"
    },
    {
      text: "Melhor massagem que já fiz. Cada sessão é um verdadeiro cuidado com o corpo e a alma.",
      author: "Juliana Santos"
    }
  ];

  return (
    <section id="depoimentos" className="py-20 bg-[#e8e6df]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-center text-primary mb-4">
            Depoimentos
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            O que dizem sobre mim
          </p>
          {/* Schema.org Review para SEO */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "itemListElement": testimonials.map((t, i) => ({
              "@type": "Review",
              "reviewBody": t.text,
              "author": {"@type": "Person", "name": t.author},
              "reviewRating": {"@type": "Rating", "ratingValue": 5, "bestRating": 5},
              "position": i+1
            }))
          })}} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-6">
                  <Quote className="w-10 h-10 text-accent/30 mb-4" />
                  <p className="text-foreground italic mb-4 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="w-5 h-5 fill-yellow-400 text-yellow-400" 
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">
                    — {testimonial.author}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;