import React, { useState } from 'react';
import { ShoppingBag, MessageCircle, Menu, X } from 'lucide-react';
import { STORE_CONFIG, abrirWhatsApp } from '../config/storeConfig';

export default function Navbar({ totalItems, onOpenCart }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0C]/85 backdrop-blur-xl border-b border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <a href="#inicio" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-white text-[#0A0A0C] flex items-center justify-center font-black text-sm tracking-tighter">
            GS
          </div>
          <div className="leading-none">
            <span className="font-bold text-white tracking-tight text-sm sm:text-base block">
              {STORE_CONFIG.nombre}
            </span>
            <span className="text-[11px] text-zinc-500">
              {STORE_CONFIG.handle}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-widest text-zinc-400">
          <a href="#catalogo" className="hover:text-white transition">Catálogo</a>
          <a href="#entregas" className="hover:text-white transition">Entregas</a>
          <a href="#faq" className="hover:text-white transition">FAQ</a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => abrirWhatsApp('Hola Goity Store! Quiero hacer una consulta.')}
            className="hidden sm:flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold px-3.5 py-2 rounded-full transition cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Consultar</span>
          </button>

          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 bg-[#4777ff] hover:bg-[#3865e6] text-white text-xs font-bold px-3.5 py-2 rounded-full transition cursor-pointer"
            aria-label="Abrir carrito"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Pedido</span>
            {totalItems > 0 && (
              <span className="bg-white text-[#0A0A0C] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuAbierto((prev) => !prev)}
            className="md:hidden p-2 rounded-full bg-white/5 border border-white/10 text-zinc-200 cursor-pointer"
            aria-label="Menú"
          >
            {menuAbierto ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav className="md:hidden border-t border-white/8 bg-[#0A0A0C] px-4 py-4 flex flex-col gap-3 text-sm font-medium text-zinc-300">
          <a href="#catalogo" onClick={() => setMenuAbierto(false)} className="py-1 hover:text-white">Catálogo</a>
          <a href="#entregas" onClick={() => setMenuAbierto(false)} className="py-1 hover:text-white">Entregas y reseñas</a>
          <a href="#faq" onClick={() => setMenuAbierto(false)} className="py-1 hover:text-white">Preguntas frecuentes</a>
          <button
            onClick={() => {
              setMenuAbierto(false);
              abrirWhatsApp('Hola Goity Store! Quiero hacer una consulta.');
            }}
            className="mt-1 flex items-center justify-center gap-2 bg-emerald-600 text-white text-xs font-bold py-2.5 rounded-xl cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Consultar por WhatsApp</span>
          </button>
        </nav>
      )}
    </header>
  );
}