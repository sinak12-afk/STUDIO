import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { PreviewModal, type PreviewModalState } from './components/PreviewModal';
import { PrivacyModal } from './components/PrivacyModal';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { WhyUs } from './components/WhyUs';
import { SERVICE_SELECT_OPTIONS, type PortfolioItem } from './data/studioData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_SELECT_OPTIONS[0]);
  const [modalState, setModalState] = useState<PreviewModalState>({ isOpen: false });
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  const handleOpenShowreel = () => {
    setModalState({ isOpen: true, mode: 'showreel' });
  };

  const handleOpenProject = (project: PortfolioItem) => {
    setModalState({ isOpen: true, mode: 'project', project });
  };

  const handleCloseModal = () => {
    setModalState({ isOpen: false });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header />

      <main className="flex-1">
        <Hero onOpenShowreel={handleOpenShowreel} />
        <About />
        <Services onSelectService={setSelectedService} />
        <Portfolio
          onOpenShowreel={handleOpenShowreel}
          onOpenProject={handleOpenProject}
        />
        <Process />
        <WhyUs />
        <Testimonials />
        <Contact
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer
        onSelectService={setSelectedService}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
      />

      <PreviewModal
        modalState={modalState}
        onClose={handleCloseModal}
        onEnquireService={setSelectedService}
      />

      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
    </div>
  );
}
