import { Card, CardContent } from "@/components/ui/card";
import { 
  Trees, 
  Droplets, 
  Thermometer, 
  Wind, 
  Home, 
  Recycle,
  Heart,
  DollarSign 
} from "lucide-react";
import benefitsImage from "@/assets/benefits-icons.jpg";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: <Thermometer className="w-12 h-12 text-accent" />,
      title: "Conforto Térmico",
      description: "Reduz a temperatura interna em até 5°C no verão e mantém o calor no inverno, diminuindo gastos com ar-condicionado.",
      stats: "Economia de até 30% na climatização"
    },
    {
      icon: <Droplets className="w-12 h-12 text-accent" />,
      title: "Gestão de Águas Pluviais",
      description: "Retém entre 50-90% da água da chuva, reduzindo enchentes urbanas e permitindo reaproveitamento.",
      stats: "Retenção de 70L/m² em média"
    },
    {
      icon: <Wind className="w-12 h-12 text-primary" />,
      title: "Purificação do Ar",
      description: "As plantas filtram poluentes atmosféricos e produzem oxigênio, melhorando a qualidade do ar local.",
      stats: "1m² produz O₂ para 1 pessoa/ano"
    },
    {
      icon: <Trees className="w-12 h-12 text-primary" />,
      title: "Biodiversidade Urbana",
      description: "Cria habitat para pássaros, insetos e pequenos animais, promovendo a biodiversidade nas cidades.",
      stats: "Aumenta 40% a vida selvagem local"
    },
    {
      icon: <Home className="w-12 h-12 text-primary-light" />,
      title: "Valorização Imobiliária",
      description: "Propriedades com telhados verdes têm maior valor de mercado e atratividade para compradores conscientes.",
      stats: "Valorização média de 15%"
    },
    {
      icon: <Recycle className="w-12 h-12 text-primary-light" />,
      title: "Sustentabilidade",
      description: "Contribui para certificações ambientais como LEED e reduz a pegada de carbono da edificação.",
      stats: "Reduz 50% das emissões de CO₂"
    },
    {
      icon: <Heart className="w-12 h-12 text-accent" />,
      title: "Bem-estar Mental",
      description: "Espaços verdes reduzem estresse, ansiedade e melhoram a qualidade de vida dos ocupantes.",
      stats: "20% menos estresse comprovado"
    },
    {
      icon: <DollarSign className="w-12 h-12 text-accent" />,
      title: "Economia Energética",
      description: "Isolamento natural reduz custos de aquecimento e refrigeração, além de prolongar a vida útil do telhado.",
      stats: "Durabilidade 2x maior que telhados convencionais"
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-gradient-to-b from-background via-secondary/20 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow opacity-50" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-gradient-hero px-5 py-2 rounded-full mb-6 shadow-glow">
            <Trees className="w-5 h-5 text-white" />
            <span className="text-white font-semibold">Vantagens Comprovadas</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Benefícios dos Telhados Verdes
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Uma solução sustentável que oferece vantagens ambientais, econômicas e sociais 
            comprovadas cientificamente para sua edificação.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-glow transition-natural hover:-translate-y-3 bg-card border-2 border-primary/10 hover:border-primary/30 overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center relative">
                <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-natural" />
                <div className="relative z-10">
                  <div className="mb-4 flex justify-center transform group-hover:scale-110 transition-natural">
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                  <div className="bg-gradient-hero px-4 py-2 rounded-full shadow-soft">
                    <span className="text-white font-semibold text-xs">
                      {benefit.stats}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div 
          className="rounded-3xl p-10 bg-cover bg-center shadow-glow border-2 border-primary/30 overflow-hidden relative group"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(16, 185, 129, 0.9), rgba(6, 182, 212, 0.9)), url(${benefitsImage})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-glow opacity-50 group-hover:opacity-70 transition-natural" />
          <div className="text-center text-white max-w-2xl mx-auto relative z-10">
            <h3 className="text-3xl font-bold mb-4 animate-fade-in">
              🌍 Impacto Ambiental Positivo
            </h3>
            <p className="text-lg leading-relaxed backdrop-blur-sm bg-white/10 p-4 rounded-2xl">
              Cada metro quadrado de telhado verde remove aproximadamente <span className="font-bold text-emerald-200">5kg de CO₂</span> 
              da atmosfera por ano, equivalente ao plantio de uma árvore jovem.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;