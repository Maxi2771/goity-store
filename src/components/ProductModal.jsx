import React from 'react';
import { X, CheckCircle2, ShoppingCart, MessageCircle } from 'lucide-react';
import { abrirWhatsApp, formatearPrecio } from '../config/storeConfig';

export default function ProductModal({ producto, onClose, onAddToCart }) {
  if (!producto) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#111115] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-2"
      >
        <div className="bg-zinc-950 h-64 md:h-full relative">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="md:hidden absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-bold text-[#4777ff] uppercase tracking-wider">
                {producto.categoria} · {producto.sku}
              </span>
              <button
                onClick={onClose}
                className="hidden md:block text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="text-xl font-black text-white mt-1.5 leading-snug">
              {producto.nombre}
            </h2>
            <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
              {producto.descripcion}
            </p>

            {producto.specs?.length > 0 && (
              <ul className="mt-4 space-y-1.5">
                {producto.specs.map((spec, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7c3aed] shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-4 border-t border-zinc-800 space-y-3">
            <div>
              <p className="text-2xl font-black text-white">
                {formatearPrecio(producto.precio)}
              </p>
              {producto.precioTransferencia > 0 && (
                <p className="text-xs font-semibold text-emerald-400">
                  {formatearPrecio(producto.precioTransferencia)} en efectivo / transferencia
                </p>
              )}
            </div>

            <div className="flex gap-2">
              {producto.stock && (
                <button
                  onClick={() => {
                    onAddToCart(producto);
                    onClose();
                  }}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#4777ff] hover:bg-[#3865e6] text-white text-xs font-bold py-3 rounded-xl transition cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Agregar</span>
                </button>
              )}
              <button
                onClick={() =>
                  abrirWhatsApp(
                    `Hola Goity Store! Tengo una consulta sobre ${producto.nombre} (${producto.sku}).`
                  )
                }
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-3 rounded-xl transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consultar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}