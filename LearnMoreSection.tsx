import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, 
  Layers, 
  Wrench, 
  Sprout, 
  Shield,
  BookOpen,
  Download,
  Droplets
} from "lucide-react";
import layersImage from "@/assets/green-roof-layers.jpg";
import residentialImage from "@/assets/residential-green-roof.jpg";

interface LearnMoreSectionProps {
  onBackClick: () => void;
}

const LearnMoreSection = ({ onBackClick }: LearnMoreSectionProps) => {
  return (
    <section 
      className="min-h-screen py-20 bg-gradient-earth relative"
      style={{
        backgroundImage: `url(${residentialImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-gradient-earth/95" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={onBackClick}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao Início
          </Button>
          
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Saiba Mais Sobre Telhados Verdes
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore os aspectos técnicos, tipos de sistemas e implementação dos telhados verdes ecológicos.
            </p>
          </div>
        </div>

        <Tabs defaultValue="types" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="types">Tipos de Sistema</TabsTrigger>
            <TabsTrigger value="layers">Camadas</TabsTrigger>
            <TabsTrigger value="plants">Vegetação</TabsTrigger>
          </TabsList>

          <TabsContent value="types" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="w-6 h-6 text-primary" />
                    Sistema Extensivo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <img 
                    src={residentialImage} 
                    alt="Telhado verde extensivo" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Características:</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Espessura do substrato: 5-15 cm</li>
                      <li>• Peso: 80-150 kg/m²</li>
                      <li>• Vegetação: Gramíneas, musgos, suculentas</li>
                      <li>• Manutenção: Baixa</li>
                      <li>• Custo: R$ 80-150/m²</li>
                    </ul>
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <p className="text-primary font-medium">
                        Ideal para: Residências, galpões industriais, reformas
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sprout className="w-6 h-6 text-primary" />
                    Sistema Intensivo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <img 
                    src={layersImage} 
                    alt="Telhado verde intensivo" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Características:</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Espessura do substrato: 15-100 cm</li>
                      <li>• Peso: 200-500 kg/m²</li>
                      <li>• Vegetação: Arbustos, árvores pequenas, jardins</li>
                      <li>• Manutenção: Regular</li>
                      <li>• Custo: R$ 200-500/m²</li>
                    </ul>
                    <div className="bg-accent/10 p-3 rounded-lg">
                      <p className="text-accent font-medium">
                        Ideal para: Edifícios comerciais, espaços de lazer, escolas
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="layers" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="w-6 h-6 text-primary" />
                  Estrutura em Camadas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <img 
                  src={layersImage} 
                  alt="Camadas do telhado verde" 
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Camadas de Baixo para Cima:</h4>
                    <div className="space-y-3">
                      <div className="border-l-4 border-primary pl-4">
                        <h5 className="font-medium">1. Laje Estrutural</h5>
                        <p className="text-sm text-muted-foreground">Base resistente que suporta todo o peso</p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h5 className="font-medium">2. Impermeabilização</h5>
                        <p className="text-sm text-muted-foreground">Membrana à prova d'água e raízes</p>
                      </div>
                      <div className="border-l-4 border-accent pl-4">
                        <h5 className="font-medium">3. Isolamento Térmico</h5>
                        <p className="text-sm text-muted-foreground">Melhora eficiência energética</p>
                      </div>
                      <div className="border-l-4 border-accent pl-4">
                        <h5 className="font-medium">4. Camada Drenante</h5>
                        <p className="text-sm text-muted-foreground">Remove excesso de água</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Camadas Superiores:</h4>
                    <div className="space-y-3">
                      <div className="border-l-4 border-primary-light pl-4">
                        <h5 className="font-medium">5. Filtro Geotêxtil</h5>
                        <p className="text-sm text-muted-foreground">Impede passagem de partículas finas</p>
                      </div>
                      <div className="border-l-4 border-primary-light pl-4">
                        <h5 className="font-medium">6. Substrato de Crescimento</h5>
                        <p className="text-sm text-muted-foreground">Solo especial leve e nutritivo</p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h5 className="font-medium">7. Vegetação</h5>
                        <p className="text-sm text-muted-foreground">Plantas adaptadas ao ambiente</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="plants" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-primary">Gramíneas</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Festuca</li>
                    <li>• Grama-amendoim</li>
                    <li>• Grama-preta</li>
                    <li>• Capim-cidreira</li>
                  </ul>
                  <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                    <p className="text-primary text-sm font-medium">
                      Baixa manutenção, resistente à seca
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-accent">Suculentas</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Sedum species</li>
                    <li>• Echeveria</li>
                    <li>• Portulaca</li>
                    <li>• Kalanchoe</li>
                  </ul>
                  <div className="mt-4 p-3 bg-accent/10 rounded-lg">
                    <p className="text-accent text-sm font-medium">
                      Extremamente resistente, cores vibrantes
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-primary-light">Aromáticas</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Alecrim</li>
                    <li>• Lavanda</li>
                    <li>• Tomilho</li>
                    <li>• Manjericão</li>
                  </ul>
                  <div className="mt-4 p-3 bg-primary-light/10 rounded-lg">
                    <p className="text-primary-light text-sm font-medium">
                      Funcional e perfumada
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

        </Tabs>
      </div>
    </section>
  );
};

export default LearnMoreSection;