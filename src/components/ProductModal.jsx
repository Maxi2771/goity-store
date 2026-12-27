import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  ShoppingCart,
  MessageCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { abrirWhatsApp, formatearPrecio } from '../config/storeConfig';

export default function ProductModal({ producto, onClose, onAddToCart }) {
  const [varianteIdx, setVarianteIdx] = useState(0);
  const [fotoIdx, setFotoIdx] = useState(0);

  useEffect(() => {
    setVarianteIdx(0);
    setFotoIdx(0);
  }, [producto]);

  useEffect(() => {
    setFotoIdx(0);
  }, [varianteIdx]);

  if (!producto) return null;

  const tieneVariantes = Array.isArray(producto.variantes) && producto.variantes.length > 0;
  const varianteActual = tieneVariantes ? producto.variantes[varianteIdx] : null;
  const precioMostrar = varianteActual ? varianteActual.precio : producto.precio;
  const skuMostrar = varianteActual ? varianteActual.sku : producto.sku;

  const galeria =
    varianteActual?.imagenes?.length > 0
      ? varianteActual.imagenes
      : producto.imagenes?.length > 0
      ? producto.imagenes
      : [producto.imagen];

  const anteriorFoto = () => {
    setFotoIdx((prev) => (prev === 0 ? galeria.length - 1 : prev - 1));
  };

  const siguienteFoto = () => {
    setFotoIdx((prev) => (prev === galeria.length - 1 ? 0 : prev + 1));
  };

  const handleAgregar = () => {
    if (varianteActual) {
      onAddToCart({
        ...producto,
        id: `${producto.id}-${varianteActual.color}`,
        nombre: `${producto.nombre} (${varianteActual.color})`,
        precio: varianteActual.precio,
        sku: varianteActual.sku,
        colorSeleccionado: varianteActual.color
      });
    } else {
      onAddToCart(producto);
    }
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#111115] border border-white/10 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-2"
      >
        {/* --- COLUMNA CARRUSEL (tamaño fijo y adaptable) --- */}
        <div className="bg-zinc-950 flex flex-col justify-between">
          <div className="relative w-full h-64 sm:h-80 md:h-[420px] overflow-hidden bg-zinc-950 flex items-center justify-center">
            <img
              src={galeria[fotoIdx] || producto.imagen}
              alt={`${producto.nombre}${varianteActual ? ` - ${varianteActual.color}` : ''}`}
              className="w-full h-full object-contain p-3 transition-opacity duration-300"
            />

            <button
              onClick={onClose}
              className="md:hidden absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white"
              aria-label="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>

            {galeria.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={anteriorFoto}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition cursor-pointer"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={siguienteFoto}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition cursor-pointer"
                  aria-label="Siguiente foto"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/50 backdrop-blur-xs px-2.5 py-1.5 rounded-full">
                  {galeria.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setFotoIdx(i)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        fotoIdx === i ? 'w-4 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'
                      }`}
                      aria-label={`Ver foto ${i + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {galeria.length > 1 && (
            <div className="flex gap-2 p-3 bg-[#0A0A0C] border-t border-white/8 overflow-x-auto">
              {galeria.map((url, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setFotoIdx(i)}
                  className={`w-14 h-14 rounded-lg overflow-hidden shrink-0 border-2 bg-zinc-950 transition cursor-pointer ${
                    fotoIdx === i ? 'border-[#4777ff]' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt="" className="w-full h-full object-contain p-0.5" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-bold text-[#4777ff] uppercase tracking-wider">
                {producto.categoria} · {skuMostrar}
              </span>
              <button
                onClick={onClose}
                className="hidden md:block text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Cerrar"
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

            {tieneVariantes && (
              <div className="mt-4">
                <p className="text-[11px] uppercase tracking-wider font-bold text-zinc-500 mb-2">
                  Elegí el color
                </p>
                <div className="flex flex-wrap gap-2">
                  {producto.variantes.map((v, i) => (
                    <button
                      key={v.color}
                      type="button"
                      onClick={() => setVarianteIdx(i)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        varianteIdx === i
                          ? 'border-[#4777ff] bg-[#4777ff]/15 text-white'
                          : 'border-white/10 text-zinc-400 hover:border-white/25'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/30"
                        style={{ backgroundColor: v.hex }}
                      />
                      <span>{v.color}</span>
                      <span className="text-zinc-300 font-normal">
                        {formatearPrecio(v.precio)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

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

          <div className="pt-4 border-t border-white/10 space-y-3">
            <div>
              <p className="text-2xl font-black text-white">
                {formatearPrecio(precioMostrar)}
              </p>
              <p className="text-xs font-semibold text-emerald-400">
                Pago únicamente en efectivo
              </p>
            </div>

            <div className="flex gap-2">
              {producto.stock && (
                <button
                  onClick={handleAgregar}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#4777ff] hover:bg-[#3865e6] text-white text-xs font-bold py-3 rounded-xl transition cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Agregar</span>
                </button>
              )}
              <button
                onClick={() =>
                  abrirWhatsApp(
                    `Hola Goity Store! Tengo una consulta sobre ${producto.nombre}${
                      varianteActual ? ` en color ${varianteActual.color}` : ''
                    } (${skuMostrar}).`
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