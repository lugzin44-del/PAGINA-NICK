
import React from 'react';
import { ChatBubbleLeftRightIcon } from './icons/ChatBubbleLeftRightIcon';
import { EnvelopeIcon } from './icons/EnvelopeIcon';
import { UserGroupIcon } from './icons/UserGroupIcon';

const supportChannels = [
  {
    icon: <ChatBubbleLeftRightIcon className="w-8 h-8"/>,
    title: "WhatsApp",
    details: "(11) 91234-5678"
  },
  {
    icon: <EnvelopeIcon className="w-8 h-8"/>,
    title: "E-mail",
    details: "suporte@holoscursoseterapias.com.br"
  },
  {
    icon: <UserGroupIcon className="w-8 h-8"/>,
    title: "Telegram",
    details: "Grupo exclusivo para alunos, com networking e dúvidas em tempo real."
  }
];

export const Support: React.FC = () => {
  return (
    <section className="py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold">Suporte e Comunidade</h2>
            <p className="mt-4 text-lg text-slate-600">
                Você nunca estará sozinho. Conte com nosso suporte dedicado e uma comunidade de alunos engajada.
            </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportChannels.map((channel, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center border border-slate-200">
                    <div className="inline-block p-4 bg-green-100 text-green-600 rounded-full">
                        {channel.icon}
                    </div>
                    <h3 className="mt-4 text-xl font-bold">{channel.title}</h3>
                    <p className="mt-2 text-slate-600">{channel.details}</p>
                </div>
            ))}
        </div>
    </section>
  );
};
