
import React from 'react';

export const StickyCTA: React.FC = () => {
  return (
    <div className="sticky bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-sm p-4 border-t border-slate-700 z-50 md:hidden">
      <a
        href="#pricing"
        className="block w-full text-center font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg shadow-lg p-3 text-lg"
      >
        ✅ SIM, QUERO MINHA VAGA!
      </a>
    </div>
  );
};
