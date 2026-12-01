import { MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeBand } from './components/MarqueeBand';
import { FamilyGallerySection } from './components/FamilyGallerySection';
import { ServicesSection } from './components/ServicesSection';
import { BookingSection } from './components/BookingSection';
import { LocationAndFaq } from './components/LocationAndFaq';
import { buildWhatsAppUrl } from './data/clinicData';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <IntroCurtain />

      <div className="min-h-screen bg-pearl text-slate-ink">
        <Navbar />

        <main>
          <Hero />
          <MarqueeBand />
          <FamilyGallerySection />
          <ServicesSection />
          <BookingSection />
          <LocationAndFaq />
        </main>

        {/* Botão flutuante de WhatsApp */}
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar pelo WhatsApp da HL Serviços Médicos"
          className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full bg-royal px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy hover:shadow-xl sm:px-5"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </MotionConfig>
  );
}

export default App;
