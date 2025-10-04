import { Leaf, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow opacity-30" />
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-glow animate-float">
              <Leaf className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white">EcoTelhado</h3>
          </div>
          
          <p className="text-white/90 mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
            Projeto desenvolvido para Feira de Ciências - Promovendo sustentabilidade 
            e consciência ambiental através da tecnologia de telhados verdes.
          </p>
          
          <div className="border-t border-white/20 pt-8">
            <p className="text-white/80 flex items-center justify-center gap-2 text-lg mb-3">
              Feito com <Heart className="w-5 h-5 text-red-300 animate-pulse" /> para um futuro mais verde
            </p>
            <p className="text-white/60 text-sm">
              © 2024 EcoTelhado - Feira de Ciências
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;