
import React from 'react';

const testimonialsData = [
  {
    quote: "Em 4 meses, já atendia 2 clientes por dia e dobrei meu faturamento!",
    name: "Marina S.",
    prevJob: "ex-professora de yoga",
    image: "https://picsum.photos/100/100?random=10"
  },
  {
    quote: "O estágio supervisionado foi transformador. Hoje trabalho em clínica e recuperei meu investimento em 1 mês.",
    name: "Lucas M.",
    prevJob: "ex-ambientalista",
    image: "https://picsum.photos/100/100?random=11"
  },
  {
    quote: "Cobro R$ 150 por sessão de Shiatsu e me sinto superpreparada.",
    name: "Camila R.",
    prevJob: "autônoma",
    image: "https://picsum.photos/100/100?random=12"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-slate-100 rounded-lg -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold">Depoimentos de Alunos Holos</h2>
        <p className="mt-4 text-lg text-slate-600">
          Veja como a vida de nossos alunos se transformou após a formação.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonialsData.map((testimonial, index) => (
          <div key={index} className="bg-white p-8 rounded-xl shadow-lg flex flex-col">
            <div className="flex-grow">
              <p className="text-slate-700 italic">“{testimonial.quote}”</p>
            </div>
            <div className="mt-6 flex items-center">
              <img src={testimonial.image} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover" />
              <div className="ml-4">
                <p className="font-bold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.prevJob}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
