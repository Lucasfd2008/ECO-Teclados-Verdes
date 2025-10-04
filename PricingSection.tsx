import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Leaf, TreeDeciduous } from "lucide-react";

const PricingSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background via-primary/5 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow opacity-30" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-gradient-hero px-5 py-2 rounded-full mb-6 shadow-glow">
            <DollarSign className="w-5 h-5 text-white" />
            <span className="text-white font-semibold">Investimento Transparente</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Investimento em Telhado Verde
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Conheça os valores de implementação e entenda o investimento necessário para o seu projeto
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12 animate-slide-up">
          {/* Telhado Extensivo */}
          <Card className="group shadow-card hover:shadow-glow transition-natural hover:-translate-y-2 border-2 border-primary/20 hover:border-primary/40 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-natural" />
            <CardHeader className="bg-gradient-to-br from-primary/15 to-emerald-50 relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-gradient-hero rounded-xl shadow-soft">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <Badge className="bg-accent text-white shadow-soft">Popular</Badge>
              </div>
              <CardTitle className="text-2xl font-bold">Telhado Extensivo Básico</CardTitle>
              <CardDescription className="text-base">Sistema leve e de baixa manutenção</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 relative z-10">
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold bg-gradient-accent bg-clip-text text-transparent">R$ 150</span>
                  <span className="text-muted-foreground font-medium">a</span>
                  <span className="text-5xl font-bold bg-gradient-accent bg-clip-text text-transparent">R$ 300</span>
                </div>
                <p className="text-muted-foreground mt-2 font-medium">por m²</p>
              </div>
              
              <div className="bg-gradient-to-br from-secondary/70 to-secondary/40 p-5 rounded-2xl mb-4 border border-primary/10">
                <h4 className="font-bold mb-4 text-foreground flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-primary" />
                  Plantas Recomendadas:
                </h4>
                <div className="space-y-3">
                  <div className="bg-background/60 backdrop-blur-sm p-3 rounded-xl">
                    <p className="font-semibold text-sm text-foreground">Suculenta simples (muda pequena)</p>
                    <p className="text-sm text-primary font-bold">R$ 1,70 a R$ 15,00</p>
                    <p className="text-xs text-muted-foreground mt-1">*Varia conforme tamanho, raridade e composição</p>
                  </div>
                  <div className="bg-background/60 backdrop-blur-sm p-3 rounded-xl">
                    <p className="font-semibold text-sm text-foreground">Suculenta especial ou ornamental</p>
                    <p className="text-sm text-primary font-bold">R$ 14,00 a R$ 100,00</p>
                    <p className="text-xs text-muted-foreground mt-1">*Vasos maiores e espécies diferenciadas</p>
                  </div>
                  <div className="bg-background/60 backdrop-blur-sm p-3 rounded-xl">
                    <p className="font-semibold text-sm text-foreground">Kit de Suculentas</p>
                    <p className="text-sm text-primary font-bold">R$ 7,99 a R$ 360,00</p>
                    <p className="text-xs text-muted-foreground mt-1">*Vários vasos/mudas em conjunto</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-hero p-4 rounded-2xl shadow-soft">
                <p className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Exemplo prático:
                </p>
                <p className="text-sm text-white/90">
                  Para cobrir <span className="font-bold">2 m²</span>, o investimento fica entre <span className="font-bold text-emerald-200">R$ 300 a R$ 600</span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Telhado Intensivo */}
          <Card className="group shadow-card hover:shadow-glow transition-natural hover:-translate-y-2 border-2 border-primary/30 hover:border-primary/50 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-natural" />
            <CardHeader className="bg-gradient-to-br from-primary/25 to-accent/20 relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-gradient-hero rounded-xl shadow-soft">
                  <TreeDeciduous className="w-6 h-6 text-white" />
                </div>
                <Badge className="bg-gradient-hero text-white shadow-soft border-0">Premium</Badge>
              </div>
              <CardTitle className="text-2xl font-bold">Telhado Intensivo</CardTitle>
              <CardDescription className="text-base">Sistema completo para árvores e jardins</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 relative z-10">
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold bg-gradient-accent bg-clip-text text-transparent">R$ 600+</span>
                </div>
                <p className="text-muted-foreground mt-2 font-medium">por m²</p>
                <p className="text-xs text-muted-foreground mt-2">*Valor pode aumentar conforme as plantas escolhidas</p>
              </div>
              
              <div className="bg-gradient-to-br from-secondary/70 to-secondary/40 p-5 rounded-2xl mb-4 border border-primary/10">
                <h4 className="font-bold mb-4 text-foreground flex items-center gap-2">
                  <TreeDeciduous className="w-5 h-5 text-primary" />
                  Plantas Recomendadas:
                </h4>
                <div className="space-y-3">
                  <div className="bg-background/60 backdrop-blur-sm p-3 rounded-xl">
                    <p className="font-semibold text-sm text-foreground">Muda de Ipê Rosa</p>
                    <p className="text-sm text-primary font-bold">R$ 30,00 a R$ 100,00</p>
                    <p className="text-xs text-muted-foreground mt-1">*Árvore ornamental de floração exuberante</p>
                  </div>
                  <div className="bg-background/60 backdrop-blur-sm p-3 rounded-xl">
                    <p className="font-semibold text-sm text-foreground">Muda de Laranjeira</p>
                    <p className="text-sm text-primary font-bold">R$ 40,00 a R$ 150,00</p>
                    <p className="text-xs text-muted-foreground mt-1">*Frutífera ideal para telhados verdes</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-hero p-4 rounded-2xl shadow-soft">
                <p className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Exemplo prático:
                </p>
                <p className="text-sm text-white/90">
                  Para cobrir <span className="font-bold">2 m²</span>, o investimento inicia em <span className="font-bold text-emerald-200">R$ 1.200</span> ou mais
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20 p-8 rounded-3xl max-w-3xl mx-auto shadow-card backdrop-blur-sm">
          <h3 className="font-bold text-xl mb-4 text-foreground flex items-center gap-2">
            <span className="text-2xl">💡</span>
            Informações importantes:
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3 items-start">
              <span className="text-primary text-xl">•</span>
              <span className="text-foreground">Os valores são estimativas e podem variar conforme região e fornecedores</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-primary text-xl">•</span>
              <span className="text-foreground">Telhados extensivos são ideais para quem busca baixo custo e manutenção</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-primary text-xl">•</span>
              <span className="text-foreground">Telhados intensivos permitem maior diversidade de plantas e uso do espaço</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-primary text-xl">•</span>
              <span className="text-foreground">Consulte um profissional para avaliar a estrutura antes da instalação</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;