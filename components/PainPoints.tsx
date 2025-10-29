
import React from 'react';
import { XCircleIcon } from './icons/XCircleIcon';
import { HeartIcon } from './icons/HeartIcon';

export const PainPoints: React.FC = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div className="bg-red-50 border border-red-200 p-8 rounded-lg">
          <div className="flex items-center">
            <XCircleIcon className="w-10 h-10 text-red-500 mr-4"/>
            <h3 className="text-2xl font-bold text-red-800">Dores Atuais</h3>
          </div>
          <ul className="mt-4 space-y-2 text-red-700 list-disc list-inside">
            <li>Insatisfação com a carreira atual</li>
            <li>Baixo salário e falta de perspectiva</li>
            <li>Frustração por não ajudar o próximo de forma impactante</li>
          </ul>
        </div>

        <div className="bg-green-50 border border-green-200 p-8 rounded-lg">
          <div className="flex items-center">
            <HeartIcon className="w-10 h-10 text-green-500 mr-4"/>
            <h3 className="text-2xl font-bold text-green-800">Desejos Futuros</h3>
          </div>
          <ul className="mt-4 space-y-2 text-green-700 list-disc list-inside">
            <li>Autonomia financeira e horários flexíveis</li>
            <li>Realização pessoal ao aliviar dores e sofrimentos</li>
            <li>Reconhecimento como um profissional de saúde e bem-estar</li>
          </ul>
        </div>
      </div>
    </section>
  );
};
