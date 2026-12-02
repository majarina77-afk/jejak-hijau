import { useState } from 'react';
import { AiConsultationSection } from './components/AiConsultationSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import type { EducationModule } from './data/content';

export default function App() {
  const [activeEducationModule, setActiveEducationModule] =
    useState<EducationModule['id']>('prinsip');

  const handleSelectUpcycling = () => {
    setActiveEducationModule('upcycling');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1F2C24]">
      <Navbar onSelectUpcycling={handleSelectUpcycling} />
      <main>
        <HeroSection />
        <EducationSection
          activeModuleId={activeEducationModule}
          onChangeModule={setActiveEducationModule}
        />
        <ProductCatalogSection />
        <AiConsultationSection />
      </main>
      <Footer onSelectUpcycling={handleSelectUpcycling} />
    </div>
  );
}
