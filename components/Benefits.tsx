
import React from 'react';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

const benefits = [
  "Atender seus primeiros clientes e dobrar seu faturamento",
  "Cobrar R$ 100–160 por sessão de 60 min",
  "Trabalhar em spas, clínicas ou levando seu aparato até o conforto do lar"
];

export const Benefits: React.FC = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
          Descubra como, em até 6 meses, você poderá:
        </h2>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {benefits.map((benefit, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
            <CheckCircleIcon className="w-12 h-12 text-green-500 mx-auto" />
            <p className="mt-4 text-lg font-semibold">{benefit}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
