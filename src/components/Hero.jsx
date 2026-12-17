import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { abrirWhatsApp } from '../config/storeConfig';

export default function Hero() {
  return (
    <section id="inicio" className="relative border-b border-white/8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#4777ff] mb-5">
                CABA & GBA · Entregas en el día
            </p>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.03]">
              Equipamiento real para estudiar y trabajar.
            </h1>

            <p className="text-zinc-400 text-base sm:text-lg max-w-lg mt-5 leading-relaxed">
              Calculadoras científicas, tablets, lápices ópticos y celulares nuevos en caja. Stock verificado y atención directa por WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mt-8">
              <a
                href="#catalogo"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-zinc-200 text-[#0A0A0C] font-bold text-sm px-6 py-3.5 rounded-full transition"
              >
                <span>Explorar catálogo</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                onClick={() =>
                  abrirWhatsApp('Hola Goity Store! Quiero que me asesores para elegir un equipo.')
                }
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/12 text-white font-semibold text-sm px-6 py-3.5 rounded-full transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Hablar por WhatsApp</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="col-span-2 relative rounded-2xl overflow-hidden border border-white/10 h-52 bg-[#111115]">
              <img
                src="https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80"
                alt="Tablets para estudio"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-[11px] uppercase tracking-widest text-zinc-300 font-bold">Destacado</p>
                <p className="text-base font-bold text-white">Tablets & Smart Pens</p>
              </div>
            </div>

            <div className="bg-[#111115] border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
              <p className="text-2xl font-black text-white">100%</p>
              <p className="text-xs text-zinc-400 mt-1">Originales nuevos en caja</p>
            </div>

            <div className="bg-[#4777ff] rounded-2xl p-5 flex flex-col justify-between">
              <p className="text-2xl font-black text-white">CABA</p>
              <p className="text-xs text-blue-100 mt-1">Entregas en facultades y puntos de encuentro</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}