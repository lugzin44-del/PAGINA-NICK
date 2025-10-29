
import React from 'react';
import { CheckIcon } from './icons/CheckIcon';

const techniques = [
  "Auriculoterapia", "Geoterapia", "Cinco Elementos", "Bioenergética",
  "Técnica de Atendimento", "Massagem Desportiva, Deep Tissue e Miofascial (teoria)",
  "Drenagem Linfática Básica", "Massagem Relaxante", "Reflexologia Podal",
  "Aromaterapia", "Shiatsu", "Reequilíbrio dos Chakras",
  "Ética Profissional e Anatomia para Massoterapeutas"
];

export const CourseContent: React.FC = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold">Formação Completa de A a Z</h2>
        <p className="mt-4 text-lg text-slate-600">
          Domine 13 técnicas essenciais para se tornar um profissional requisitado e bem-sucedido.
        </p>
      </div>
      <div className="mt-12 max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-xl border border-slate-200">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
          {techniques.map((tech, index) => (
            <li key={index} className="flex items-center">
              <CheckIcon className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
              <span className="text-slate-700 font-medium">{tech}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
