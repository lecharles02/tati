import galeria1 from "@/assets/galeria-1.jpg";
import galeria2 from "@/assets/galeria2.jpg";
import sobreMim from "@/assets/sobre-mim.jpg";

const Gallery = () => {
  return (
    <section id="galeria" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-8 text-center">Galeria</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex justify-center">
              <img
                src={galeria1}
                alt="Ambiente de massagem - Galeria 1"
                className="w-full max-w-xs h-auto rounded-lg shadow-lg object-cover md:max-w-md"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="flex justify-center">
              <img
                src={galeria2}
                alt="Ambiente de massagem - Galeria 2"
                  className="w-full max-w-xs h-auto rounded-lg shadow-lg object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="flex justify-center">
              <img
                src={sobreMim}
                alt="Tatiana Amaral - Sobre Mim"
                  className="w-full max-w-xs h-auto rounded-lg shadow-lg object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
