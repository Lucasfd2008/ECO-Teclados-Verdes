import { Button } from "@/components/ui/button";
import { Leaf, Menu } from "lucide-react";

interface HeaderProps {
  onLearnMoreClick: () => void;
}

const Header = ({ onLearnMoreClick }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-primary/20 shadow-soft">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-hero rounded-2xl flex items-center justify-center shadow-glow animate-float">
              <Leaf className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent">EcoTelhado</h1>
              <p className="text-sm text-muted-foreground font-medium">Sustentabilidade Verde</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-foreground hover:text-primary transition-smooth font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
              Início
            </a>
            <a href="#benefits" className="text-foreground hover:text-primary transition-smooth font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
              Benefícios
            </a>
            <Button 
              onClick={onLearnMoreClick}
              className="bg-gradient-hero hover:shadow-glow hover:scale-105 transition-natural rounded-full px-6"
            >
              Saiba Mais
            </Button>
          </nav>
          
          <Button variant="ghost" size="icon" className="md:hidden hover:bg-primary/10">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;