
import React from 'react';
import { PlayCircleIcon } from './icons/PlayCircleIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-800 text-white py-12 md:py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
          Torne-se um Massoterapeuta Profissional e Dobre seu Faturamento em até 6 Meses
        </h1>
        <p className="mt-4 md:mt-6 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
          Descubra o método completo para iniciar uma carreira de sucesso, com certificado reconhecido e acesso vitalício.
        </p>
        <div className="mt-8 md:mt-10 max-w-4xl mx-auto">
          <div className="relative aspect-video bg-black rounded-lg shadow-2xl overflow-hidden group cursor-pointer">
            <img 
              src="https://picsum.photos/1280/720?random=1" 
              alt="Apresentação do curso de massoterapia" 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-50 transition-opacity"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <PlayCircleIcon className="w-20 h-20 md:w-24 md:h-24 text-white drop-shadow-lg transition-transform transform group-hover:scale-110" />
              <p className="mt-4 text-xl md:text-2xl font-bold uppercase tracking-wider">
                ▶️ ASSISTA AO VÍDEO DE APRESENTAÇÃO AGORA
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
