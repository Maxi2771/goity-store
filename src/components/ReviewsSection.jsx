import React from 'react';
import { Star, MapPin } from 'lucide-react';

export default function ReviewsSection({ resenas }) {
    if (!Array.isArray(resenas) || resenas.length === 0) return null;

  return (
    <section id="entregas" className="border-t border-white/8 bg-[#0D0D10] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#4777ff] mb-2">
              Prueba social
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Entregas reales y reseñas
            </h2>
          </div>
          <p className="text-xs text-zinc-400 max-w-xs">
            Clientes que ya equiparon su cursada o trabajo con Goity Store.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {resenas.map((r) => (
            <div
              key={r.id}
              className="bg-[#111115] border border-white/8 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              {r.foto && (
                <div className="h-48 bg-zinc-950 overflow-hidden">
                  <img
                    src={r.foto}
                    alt={`Entrega a ${r.cliente}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex text-amber-400">
                      {Array.from({ length: r.estrellas || 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 truncate">
                      {r.producto}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    "{r.comentario}"
                  </p>
                </div>

                <div className="pt-3 border-t border-white/6 flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{r.cliente}</span>
                  <span className="text-zinc-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#4777ff]" />
                    {r.zona}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}