import { useState } from 'react';
import { DualCardsSection } from './components/DualCardsSection';
import { FooterCtaSection } from './components/FooterCtaSection';
import { HeroSection } from './components/HeroSection';
import { LeadFormSection } from './components/LeadFormSection';
import { ResultsSection } from './components/ResultsSection';
import { SpaceBackground } from './components/SpaceBackground';
import { TopNav } from './components/TopNav';
import type { IntentOption } from './config/googleForm';
import { useTimeOnPage } from './hooks/useTimeOnPage';

export function App() {
  useTimeOnPage();

  const [selectedIntent, setSelectedIntent] = useState<IntentOption | ''>('');
  const [highlightSignal, setHighlightSignal] = useState(0);

  const handleSelectIntent = (intent: IntentOption) => {
    setSelectedIntent(intent);
    setHighlightSignal((prev) => prev + 1);

    const formSection = document.getElementById('registro');
    formSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#13141A] text-white">
      <SpaceBackground />
      <TopNav onSelectIntent={handleSelectIntent} />

      <main className="relative z-10">
        <HeroSection />
        <DualCardsSection onSelectIntent={handleSelectIntent} />
        <LeadFormSection
          selectedIntent={selectedIntent}
          onIntentChange={setSelectedIntent}
          highlightSignal={highlightSignal}
        />
        <ResultsSection />
        <FooterCtaSection onSelectIntent={handleSelectIntent} />
      </main>
    </div>
  );
}

export default App;
