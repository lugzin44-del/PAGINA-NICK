
import React from 'react';
import { CTAButton } from './CTAButton';
import { SparklesIcon } from './icons/SparklesIcon';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <SparklesIcon className="w-12 h-12 mx-auto text-amber-500"/>
        <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">
          Sua Nova Carreira Começa Agora
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Transforme sua vida e carreira: inscreva-se agora e comece a trilhar o caminho do sucesso como massoterapeuta! Não deixe essa oportunidade passar.
        </p>
        <div className="mt-10">
          <CTAButton>
            🎓 QUERO ME TORNAR UM MASSOTERAPEUTA PROFISSIONAL – R$ 997
          </CTAButton>
        </div>
      </div>
    </section>
  );
};
