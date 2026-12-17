import React from 'react';
import { Plus, MessageCircle } from 'lucide-react';
import { abrirWhatsApp, formatearPrecio } from '../config/storeConfig';

export default function ProductCard({ producto, onAddToCart, onVerDetalle }) {
  return (
    <article className="bg-[#111115] border border-white/8 hover:border-white/25 rounded-2xl overflow-hidden flex flex-col justify-between transition group">
      <div>
        <button
          onClick={() => onVerDetalle(producto)}
          className="relative w-full aspect-[4/3] bg-zinc-950 overflow-hidden block cursor-pointer"
        >
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <span
            className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-md ${
              producto.stock
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                : 'bg-zinc-900/80 text-zinc-400 border border-white/10'
            }`}
          >
            {producto.stock ? 'En stock' : 'Consultar'}
          </span>
        </button>

        <div className="p-4">
          <p className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold">
            {producto.categoria}
          </p>
          <button
            onClick={() => onVerDetalle(producto)}
            className="text-left w-full cursor-pointer"
          >
            <h3 className="font-bold text-white text-sm sm:text-base mt-1 leading-snug line-clamp-2 group-hover:text-[#4777ff] transition">
              {producto.nombre}
            </h3>
          </button>
          <p className="text-xs text-zinc-400 mt-1 line-clamp-1">
            {producto.resumen}
          </p>
        </div>
      </div>

      <div className="px-4 pb-4 pt-3 border-t border-white/6 flex items-end justify-between gap-2">
        <div>
          <p className="text-lg font-black text-white leading-none">
            {formatearPrecio(producto.precio)}
          </p>
          {producto.precioTransferencia > 0 && (
            <p className="text-[11px] font-medium text-emerald-400 mt-1">
              {formatearPrecio(producto.precioTransferencia)} transf.
            </p>
          )}
        </div>

        {producto.stock ? (
          <button
            onClick={() => onAddToCart(producto)}
            className="w-9 h-9 rounded-full bg-white hover:bg-[#4777ff] text-[#0A0A0C] hover:text-white flex items-center justify-center transition cursor-pointer shrink-0"
            title="Agregar al pedido"
          >
            <Plus className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() =>
              abrirWhatsApp(
                `Hola Goity Store! Consulto stock de: ${producto.nombre} (${producto.sku}).`
              )
            }
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-500/20 text-emerald-400 flex items-center justify-center transition cursor-pointer shrink-0"
            title="Consultar por WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
          </button>
        )}
      </div>
    </article>
  );
}