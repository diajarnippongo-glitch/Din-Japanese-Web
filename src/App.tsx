import Sidebar from '@/components/Sidebar';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Hero from '@/components/sections/Hero';
import LearningSystem from '@/components/sections/LearningSystem';
import Benefits from '@/components/sections/Benefits';
import Instructor from '@/components/sections/Instructor';
import Pricing from '@/components/sections/Pricing';
import FAQ from '@/components/sections/FAQ';
import CtaFooter from '@/components/sections/CtaFooter';

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <Sidebar />
      <main>
        <Hero />
        <LearningSystem />
        <Benefits />
        <Instructor />
        <Pricing />
        <FAQ />
        <CtaFooter />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
