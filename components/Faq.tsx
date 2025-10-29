
import React, { useState } from 'react';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-slate-200">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-5 px-2"
      >
        <h3 className="text-lg font-semibold text-slate-800">{question}</h3>
        <ChevronDownIcon
          className={`w-6 h-6 text-slate-500 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
            <p className="pb-5 px-2 text-slate-600">{answer}</p>
        </div>
      </div>
    </div>
  );
};

const faqData = [
    {
        q: "1. Preciso ter experiência prévia?",
        a: "Nenhuma: iniciamos pelo básico e evoluímos até técnicas avançadas, com suporte total."
    },
    {
        q: "2. Como funciona o estágio prático?",
        a: "Após a parte teórica, você agenda seu estágio em clínicas e spas parceiros, com supervisão profissional."
    },
    {
        q: "3. Posso parcelar em cartão?",
        a: "Sim, em até 6× sem juros."
    },
    {
        q: "4. Meu certificado vale em todo o Brasil?",
        a: "Sim! É emitido pela Holos e reconhecido pelo SINATEM."
    },
    {
        q: "5. Até quando terei acesso ao conteúdo?",
        a: "Acesso vitalício, incluindo todas as atualizações futuras."
    }
];

export const Faq: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };
    
    return (
        <section className="py-16 md:py-24">
            <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-extrabold">Perguntas Frequentes</h2>
                <p className="mt-4 text-lg text-slate-600">
                    Tire todas as suas dúvidas antes de garantir sua vaga.
                </p>
            </div>
            <div className="mt-12 max-w-4xl mx-auto bg-white p-4 rounded-lg shadow-lg border border-slate-200">
                {faqData.map((item, index) => (
                    <FaqItem
                        key={index}
                        question={item.q}
                        answer={item.a}
                        isOpen={openIndex === index}
                        onClick={() => handleToggle(index)}
                    />
                ))}
            </div>
        </section>
    );
};
