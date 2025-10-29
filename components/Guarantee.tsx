
import React from 'react';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';

export const Guarantee: React.FC = () => {
  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center bg-green-50 border-2 border-dashed border-green-300 rounded-lg p-8">
        <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-8">
          <ShieldCheckIcon className="w-24 h-24 text-green-500" />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-green-800">Garantia Incondicional de 7 Dias</h2>
          <p className="mt-2 text-lg text-slate-700">
            Sua satisfação ou seu dinheiro de volta. Teste o curso por 7 dias sem risco: se não estiver satisfeito, devolvemos 100% do seu investimento. Sem burocracia, sem perguntas.
          </p>
        </div>
      </div>
    </section>
  );
};
