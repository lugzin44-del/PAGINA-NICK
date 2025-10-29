
import React from 'react';
import { Header } from './components/Header';
import { Benefits } from './components/Benefits';
import { WhyHolos } from './components/WhyHolos';
import { CourseContent } from './components/CourseContent';
import { Pricing } from './components/Pricing';
import { Guarantee } from './components/Guarantee';
import { Testimonials } from './components/Testimonials';
import { Faq } from './components/Faq';
import { Support } from './components/Support';
import { MarketProof } from './components/MarketProof';
import { Comparison } from './components/Comparison';
import { FinalCTA } from './components/FinalCTA';
import { StickyCTA } from './components/StickyCTA';
import { PainPoints } from './components/PainPoints';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Benefits />
        <WhyHolos />
        <CourseContent />
        <Pricing />
        <Guarantee />
        <Testimonials />
        <MarketProof />
        <PainPoints />
        <Comparison />
        <Faq />
        <Support />
        <FinalCTA />
      </main>
      <footer className="bg-slate-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
            <p className="font-bold text-lg">Holos Cursos e Terapias</p>
            <p className="text-sm mt-2">Transforme sua paixão em profissão.</p>
            <div className="mt-4 text-sm text-slate-400">
                <p>WhatsApp: (11) 91234-5678</p>
                <p>E-mail: suporte@holoscursoseterapias.com.br</p>
            </div>
        </div>
      </footer>
      <StickyCTA />
    </div>
  );
};

export default App;
