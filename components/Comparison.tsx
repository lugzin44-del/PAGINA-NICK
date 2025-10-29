
import React from 'react';
import { CheckIcon } from './icons/CheckIcon';
import { XIcon } from './icons/XIcon';

const comparisonData = [
    { feature: "Técnicas abordadas", holos: "13 (básico ao avançado)", others: "1–3 técnicas isoladas" },
    { feature: "Carga horária", holos: "460 h", others: "20–80 h" },
    { feature: "Estágio supervisionado", holos: true, others: false },
    { feature: "Certificação nacional", holos: "SINATEM", others: "Genérica ou não reconhecida" },
    { feature: "Acesso e atualizações", holos: "Vitalício", others: "Limitado ou expirável" },
    { feature: "Suporte e comunidade", holos: "WhatsApp, e-mail, Telegram", others: "Suporte mínimo" }
];

export const Comparison: React.FC = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold">Comparativo: Holos vs. Alternativas</h2>
        <p className="mt-4 text-lg text-slate-600">
            Veja por que nossa formação é a mais completa e segura do mercado.
        </p>
      </div>
      <div className="mt-12 overflow-x-auto">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl border border-slate-200">
            <table className="w-full text-left">
                <thead className="bg-slate-100">
                    <tr>
                        <th className="p-4 md:p-6 text-sm font-semibold uppercase text-slate-600">Recurso</th>
                        <th className="p-4 md:p-6 text-sm font-semibold uppercase text-white bg-green-600 text-center rounded-tl-lg">Formação Holos</th>
                        <th className="p-4 md:p-6 text-sm font-semibold uppercase text-slate-600 text-center">Outros Cursos</th>
                    </tr>
                </thead>
                <tbody>
                    {comparisonData.map((item, index) => (
                        <tr key={index} className="border-t border-slate-200">
                            <td className="p-4 md:p-6 font-semibold">{item.feature}</td>
                            <td className="p-4 md:p-6 text-center bg-green-50 font-medium text-green-800">
                                {typeof item.holos === 'boolean' ? 
                                    (item.holos ? <CheckIcon className="w-6 h-6 text-green-600 mx-auto" /> : <XIcon className="w-6 h-6 text-red-500 mx-auto" />) 
                                    : item.holos
                                }
                            </td>
                            <td className="p-4 md:p-6 text-center text-slate-500">
                                {typeof item.others === 'boolean' ? 
                                    (item.others ? <CheckIcon className="w-6 h-6 text-green-600 mx-auto" /> : <XIcon className="w-6 h-6 text-red-500 mx-auto" />) 
                                    : item.others
                                }
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </section>
  );
};
