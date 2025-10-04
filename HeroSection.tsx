import { Button } from "@/components/ui/button";
import { ArrowDown, Leaf, Droplets, Thermometer } from "lucide-react";
import heroImage from "@/assets/hero-green-roof.jpg";

interface HeroSectionProps {
  onLearnMoreClick: () => void;
}

const HeroSection = ({ onLearnMoreClick }: HeroSectionProps) => {
  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-gradient-hero opacity-20"></div>
      
      <div className="container mx-auto px-4 py-20 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-primary/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Leaf className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium">Sustentabilidade & Inovação</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in">
            Telhados Verdes
            <span className="block bg-gradient-to-r from-green-300 via-emerald-400 to-teal-400 bg-clip-text text-transparent animate-glow">
              Ecológicos
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            Transforme sua construção em um oásis sustentável. Reduza temperatura, 
            capture água da chuva e purifique o ar com tecnologia verde.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up">
            <Button 
              onClick={onLearnMoreClick}
              size="lg" 
              className="bg-gradient-hero hover:shadow-glow hover:scale-105 transition-natural text-lg px-8 py-4 rounded-full"
            >
              Descobrir Benefícios
              <ArrowDown className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-white/40 text-white hover:bg-white hover:text-primary backdrop-blur-sm hover:scale-105 transition-natural text-lg px-8 py-4 rounded-full"
            >
              Ver Projeto
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto animate-scale-in">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl hover:bg-white/20 hover:scale-105 transition-natural border border-white/20">
              <Thermometer className="w-10 h-10 text-emerald-300 mx-auto mb-3" />
              <h3 className="text-white font-bold mb-2 text-lg">Conforto Térmico</h3>
              <p className="text-gray-200 text-sm">Reduz até 5°C a temperatura interna</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl hover:bg-white/20 hover:scale-105 transition-natural border border-white/20">
              <Droplets className="w-10 h-10 text-cyan-300 mx-auto mb-3" />
              <h3 className="text-white font-bold mb-2 text-lg">Gestão de Água</h3>
              <p className="text-gray-200 text-sm">Retém até 70% da água pluvial</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl hover:bg-white/20 hover:scale-105 transition-natural border border-white/20">
              <Leaf className="w-10 h-10 text-green-300 mx-auto mb-3" />
              <h3 className="text-white font-bold mb-2 text-lg">Ar Puro</h3>
              <p className="text-gray-200 text-sm">Filtra poluentes e produz oxigênio</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-white/70" />
      </div>
    </section>
  );
};

export default HeroSection;