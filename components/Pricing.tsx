
import React from 'react';
import { CTAButton } from './CTAButton';
import { ClockIcon } from './icons/ClockIcon';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-16 md:py-24 scroll-mt-20">
      <div className="max-w-3xl mx-auto bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
        <h2 className="text-2xl font-bold uppercase tracking-widest text-green-400">Oferta Especial – Só Este Mês</h2>
        <p className="mt-6 text-xl">
          Valor de Mercado: <span className="line-through text-red-400">R$ 1 500</span>
        </p>
        <div className="my-4">
          <p className="text-4xl md:text-6xl font-extrabold">R$ 997</p>
          <p className="text-lg md:text-xl font-semibold">à vista ou até 6× sem juros</p>
        </div>
        <div className="mt-8">
            <CTAButton className="bg-green-500 hover:bg-green-600 text-slate-900">
                ✅ EU QUERO MINHA VAGA POR R$ 997
            </CTAButton>
        </div>
        <div className="mt-6 flex items-center justify-center text-sm text-amber-300">
          <ClockIcon className="w-5 h-5 mr-2"/>
          <span>Oferta válida até o dia XX/XX. Após esse prazo, o valor voltará a R$ 1 500.</span>
        </div>
      </div>
    </section>
  );
};
