
import React from 'react';
import { ChartBarIcon } from './icons/ChartBarIcon';

const marketData = [
  {
    value: "R$ 1,5 bilhão",
    description: "movimentados pelo setor de massoterapia no Brasil em 2023 (alta de 10% vs. 2022)."
  },
  {
    value: "9 milhões+",
    description: "de atendimentos de práticas integrativas pelo SUS em 2024 (crescimento de 83% desde 2022)."
  },
  {
    value: "Área em expansão",
    description: "Projeções para 2025 confirmam a massoterapia como uma das áreas de maior crescimento em saúde e bem-estar."
  }
];

export const MarketProof: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-slate-800 text-white rounded-lg -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold">Argumentos que Comprovam: O Mercado te Espera</h2>
        <p className="mt-4 text-lg text-slate-300">
            Os números não mentem. Você está entrando em uma das áreas mais promissoras da atualidade.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {marketData.map((data, index) => (
          <div key={index} className="bg-slate-700 p-6 rounded-lg text-center">
            <ChartBarIcon className="w-10 h-10 mx-auto text-green-400"/>
            <p className="mt-4 text-3xl font-bold text-green-400">{data.value}</p>
            <p className="mt-2 text-slate-300">{data.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
