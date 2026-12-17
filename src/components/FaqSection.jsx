import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/productosIniciales';

export default function FaqSection() {
  const [abierta, setAbierta] = useState(0);

  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-8">
        Preguntas frecuentes
      </h2>
      <div className="space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = abierta === idx;
          return (
            <div
              key={idx}
              className="bg-zinc-900/70 border border-zinc-800 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setAbierta(isOpen ? -1 : idx)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="font-bold text-white text-sm">{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition shrink-0 ${
                    isOpen ? 'rotate-180 text-[#4777ff]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-zinc-800/80 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}