import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import BenefitsSection from '@/components/BenefitsSection';
import PricingSection from '@/components/PricingSection';
import CalculatorSection from '@/components/CalculatorSection';
import LearnMoreSection from '@/components/LearnMoreSection';
import Footer from '@/components/Footer';

const Index = () => {
  const [showLearnMore, setShowLearnMore] = useState(false);

  const handleLearnMoreClick = () => {
    setShowLearnMore(true);
  };

  const handleBackClick = () => {
    setShowLearnMore(false);
  };

  if (showLearnMore) {
    return (
      <div className="min-h-screen bg-background">
        <Header onLearnMoreClick={handleLearnMoreClick} />
        <LearnMoreSection onBackClick={handleBackClick} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onLearnMoreClick={handleLearnMoreClick} />
      <HeroSection onLearnMoreClick={handleLearnMoreClick} />
      <BenefitsSection />
      <PricingSection />
      <CalculatorSection />
      <Footer />
    </div>
  );
};

export default Index;
