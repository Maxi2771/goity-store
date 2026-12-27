import React from 'react';
import { Truck, ShieldCheck, MessageSquare, Banknote } from 'lucide-react';

const ITEMS = [
  {
    titulo: 'Entrega rápida',
    desc: 'Puntos de encuentro en CABA, entregas en facultades y envíos coordinados.',
    icono: Truck
  },
  {
    titulo: 'Originales en caja',
    desc: 'Equipos nuevos y verificados con garantía.',
    icono: ShieldCheck
  },
  {
    titulo: 'Asesoramiento real',
    desc: 'Te ayudamos a elegir según tu carrera o uso.',
    icono: MessageSquare
  },
  {
    titulo: 'Solo efectivo',
    desc: 'Abonás en efectivo al momento de retirar o recibir tu equipo.',
    icono: Banknote
  }
];

export default function TrustSection() {
  return (
    <section id="beneficios" className="border-t border-white/8 bg-[#0D0D10] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ITEMS.map((item) => {
          const Icono = item.icono;
          return (
            <div
              key={item.titulo}
              className="bg-[#111115] border border-white/8 rounded-2xl p-5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#4777ff]/15 text-[#4777ff] flex items-center justify-center mb-3">
                <Icono className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-sm">{item.titulo}</h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}