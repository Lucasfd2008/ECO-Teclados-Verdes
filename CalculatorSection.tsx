import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calculator, Sprout, Leaf, TreeDeciduous } from "lucide-react";

type RoofType = "extensivo" | "intensivo";
type PlantType = 
  | "suculenta-simples"
  | "suculenta-especial"
  | "kit-suculentas"
  | "ipe-rosa"
  | "laranjeira";

const CalculatorSection = () => {
  const [area, setArea] = useState<string>("10");
  const [roofType, setRoofType] = useState<RoofType>("extensivo");
  const [plantType, setPlantType] = useState<PlantType>("suculenta-simples");
  const [result, setResult] = useState<{ min: number; max: number } | null>(null);

  const plantPrices: Record<PlantType, { min: number; max: number; perArea: number }> = {
    "suculenta-simples": { min: 1.7, max: 15, perArea: 20 }, // ~20 plantas por m²
    "suculenta-especial": { min: 14, max: 100, perArea: 10 }, // ~10 plantas por m²
    "kit-suculentas": { min: 7.99, max: 360, perArea: 5 }, // ~5 kits por m²
    "ipe-rosa": { min: 30, max: 100, perArea: 0.5 }, // ~0.5 plantas por m²
    "laranjeira": { min: 40, max: 150, perArea: 0.5 }, // ~0.5 plantas por m²
  };

  const roofPrices = {
    extensivo: { min: 150, max: 300 },
    intensivo: { min: 600, max: 1000 },
  };

  const calculatePrice = () => {
    const areaNum = parseFloat(area);
    if (isNaN(areaNum) || areaNum <= 0) {
      return;
    }

    const roofPrice = roofPrices[roofType];
    const plantPrice = plantPrices[plantType];

    const roofInstallMin = areaNum * roofPrice.min;
    const roofInstallMax = areaNum * roofPrice.max;

    const plantsNeeded = areaNum * plantPrice.perArea;
    const plantCostMin = plantsNeeded * plantPrice.min;
    const plantCostMax = plantsNeeded * plantPrice.max;

    const totalMin = roofInstallMin + plantCostMin;
    const totalMax = roofInstallMax + plantCostMax;

    setResult({ min: totalMin, max: totalMax });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const getPlantOptions = () => {
    if (roofType === "extensivo") {
      return (
        <>
          <SelectItem value="suculenta-simples">Suculenta simples</SelectItem>
          <SelectItem value="suculenta-especial">Suculenta especial/ornamental</SelectItem>
          <SelectItem value="kit-suculentas">Kit de Suculentas</SelectItem>
        </>
      );
    } else {
      return (
        <>
          <SelectItem value="ipe-rosa">Muda de Ipê Rosa</SelectItem>
          <SelectItem value="laranjeira">Muda de Laranjeira</SelectItem>
        </>
      );
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background via-accent/5 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow opacity-20" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-hero rounded-2xl shadow-glow animate-float">
              <Calculator className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold">
              <span className="bg-gradient-accent bg-clip-text text-transparent">
                Calculadora de Investimento
              </span>
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Simule o custo do seu telhado verde personalizado
          </p>
        </div>

        <div className="max-w-4xl mx-auto animate-slide-up">
          <Card className="shadow-glow border-2 border-primary/20">
            <CardHeader className="bg-gradient-to-br from-primary/15 to-accent/10">
              <CardTitle className="text-3xl flex items-center gap-3">
                <div className="p-2 bg-gradient-hero rounded-xl">
                  <Sprout className="w-7 h-7 text-white" />
                </div>
                Configure seu projeto
              </CardTitle>
              <CardDescription className="text-base">
                Preencha as informações abaixo para calcular o investimento estimado
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8 space-y-8">
              {/* Área */}
              <div className="space-y-3">
                <Label htmlFor="area" className="text-lg font-bold flex items-center gap-2">
                  <span className="text-primary">📏</span>
                  Área do telhado (m²)
                </Label>
                <Input
                  id="area"
                  type="number"
                  min="1"
                  step="0.1"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="Ex: 10"
                  className="text-lg h-14 border-2 border-primary/20 focus:border-primary rounded-xl"
                />
              </div>

              {/* Tipo de Telhado */}
              <div className="space-y-4">
                <Label className="text-lg font-bold flex items-center gap-2">
                  <span className="text-primary">🏗️</span>
                  Tipo de sistema
                </Label>
                <RadioGroup
                  value={roofType}
                  onValueChange={(value) => {
                    setRoofType(value as RoofType);
                    // Reset plant type when changing roof type
                    setPlantType(value === "extensivo" ? "suculenta-simples" : "ipe-rosa");
                    setResult(null);
                  }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <div>
                    <RadioGroupItem
                      value="extensivo"
                      id="extensivo"
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor="extensivo"
                      className="flex flex-col items-center justify-between rounded-2xl border-2 border-muted bg-gradient-to-br from-primary/5 to-emerald-50 p-6 hover:from-primary/10 hover:to-emerald-100 hover:scale-105 peer-data-[state=checked]:border-primary peer-data-[state=checked]:shadow-glow [&:has([data-state=checked])]:border-primary cursor-pointer transition-natural"
                    >
                      <Leaf className="w-12 h-12 text-primary mb-3" />
                      <span className="text-xl font-bold mb-2">Extensivo Básico</span>
                      <span className="text-sm text-center text-muted-foreground mb-3">
                        Sistema leve, baixa manutenção
                      </span>
                      <span className="bg-gradient-accent bg-clip-text text-transparent font-bold text-lg">R$ 150 - R$ 300/m²</span>
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem
                      value="intensivo"
                      id="intensivo"
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor="intensivo"
                      className="flex flex-col items-center justify-between rounded-2xl border-2 border-muted bg-gradient-to-br from-accent/5 to-cyan-50 p-6 hover:from-accent/10 hover:to-cyan-100 hover:scale-105 peer-data-[state=checked]:border-primary peer-data-[state=checked]:shadow-glow [&:has([data-state=checked])]:border-primary cursor-pointer transition-natural"
                    >
                      <TreeDeciduous className="w-12 h-12 text-accent mb-3" />
                      <span className="text-xl font-bold mb-2">Intensivo Premium</span>
                      <span className="text-sm text-center text-muted-foreground mb-3">
                        Sistema completo para árvores
                      </span>
                      <span className="bg-gradient-accent bg-clip-text text-transparent font-bold text-lg">R$ 600+/m²</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Tipo de Planta */}
              <div className="space-y-3">
                <Label htmlFor="plant-type" className="text-lg font-bold flex items-center gap-2">
                  <span className="text-primary">🌱</span>
                  Tipo de vegetação
                </Label>
                <Select value={plantType} onValueChange={(value) => {
                  setPlantType(value as PlantType);
                  setResult(null);
                }}>
                  <SelectTrigger id="plant-type" className="text-lg h-14 border-2 border-primary/20 rounded-xl">
                    <SelectValue placeholder="Selecione a vegetação" />
                  </SelectTrigger>
                  <SelectContent>
                    {getPlantOptions()}
                  </SelectContent>
                </Select>
              </div>

              {/* Botão Calcular */}
              <Button
                onClick={calculatePrice}
                size="lg"
                className="w-full text-lg h-16 bg-gradient-hero hover:shadow-glow hover:scale-105 transition-natural rounded-2xl"
              >
                <Calculator className="mr-2 h-6 w-6" />
                Calcular Investimento
              </Button>

              {/* Resultado */}
              {result && (
                <div className="mt-8 p-8 bg-gradient-to-br from-primary/15 to-accent/15 border-2 border-primary/30 rounded-3xl space-y-6 animate-scale-in shadow-glow">
                  <h3 className="text-3xl font-bold text-center mb-6">
                    <span className="bg-gradient-accent bg-clip-text text-transparent">
                      💰 Investimento Estimado
                    </span>
                  </h3>
                  
                  <div className="bg-background/90 backdrop-blur-sm p-6 rounded-2xl shadow-card">
                    <p className="text-sm text-muted-foreground mb-3 text-center font-medium">
                      Para <span className="font-bold text-primary">{area}m²</span> de telhado <span className="font-bold text-primary">{roofType}</span>
                    </p>
                    <div className="flex items-center justify-center gap-4 text-4xl font-bold">
                      <span className="bg-gradient-accent bg-clip-text text-transparent">{formatCurrency(result.min)}</span>
                      <span className="text-muted-foreground text-2xl">até</span>
                      <span className="bg-gradient-accent bg-clip-text text-transparent">{formatCurrency(result.max)}</span>
                    </div>
                  </div>

                  <div className="text-xs text-muted-foreground space-y-2 pt-4 border-t border-primary/20 bg-background/50 backdrop-blur-sm p-4 rounded-xl">
                    <p className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Valores incluem instalação do sistema e vegetação</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Preços estimados podem variar conforme região e fornecedores</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Consulte um profissional para orçamento detalhado</span>
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CalculatorSection;