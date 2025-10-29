
import React from 'react';
import { AcademicCapIcon } from './icons/AcademicCapIcon';
import { VideoCameraIcon } from './icons/VideoCameraIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { ArrowPathIcon } from './icons/ArrowPathIcon';

const features = [
  {
    icon: <AcademicCapIcon className="w-10 h-10" />,
    title: "13 Módulos/Técnicas (460 h)",
    description: "Tudo o que você precisa para se tornar um massoterapeuta completo e versátil."
  },
  {
    icon: <VideoCameraIcon className="w-10 h-10" />,
    title: "100 % EAD + Estágio Prático",
    description: "Flexibilidade para estudar no seu ritmo e confiança com prática supervisionada em locais credenciados."
  },
  {
    icon: <SparklesIcon className="w-10 h-10" />,
    title: "Certificado Reconhecido (SINATEM)",
    description: "Receba um certificado de 460h homologado pelo SINATEM, aceito em todo o Brasil."
  },
  {
    icon: <ArrowPathIcon className="w-10 h-10" />,
    title: "Acesso Vitalício e Atualizações Grátis",
    description: "Revise as aulas sempre que quiser e receba novidades sem pagar nada a mais por isso."
  }
];

export const WhyHolos: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-slate-100 rounded-lg -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Por que a Holos é a Melhor Escolha?</h2>
        <p className="mt-4 text-lg text-slate-600">Nossa formação foi desenhada para te levar do zero à excelência profissional com segurança e confiança.</p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start p-6 bg-white rounded-xl shadow-lg">
            <div className="flex-shrink-0 bg-green-100 text-green-600 p-3 rounded-full">
              {feature.icon}
            </div>
            <div className="ml-5">
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mt-2 text-slate-600">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
