import React from 'react';
import { X, ShoppingCart, Minus, Plus, MessageCircle } from 'lucide-react';
import { abrirWhatsApp, formatearPrecio } from '../config/storeConfig';

export default function CartDrawer({ abierto, onClose, carrito, onChangeQty }) {
  if (!abierto) return null;

  const totalItems = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  const totalLista = carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
  const totalTransf = carrito.reduce(
    (acc, i) => acc + (i.precioTransferencia || i.precio) * i.cantidad,
    0
  );

  const enviarPedido = () => {
    const detalle = carrito
      .map(
        (i) =>
          `• ${i.cantidad}x ${i.nombre} (${i.sku}) - ${formatearPrecio(
            i.precio * i.cantidad
          )}`
      )
      .join('\n');

    const mensaje = [
      'Hola Goity Store! Quiero confirmar este pedido:',
      '',
      detalle,
      '',
      `Total lista: ${formatearPrecio(totalLista)}`,
      `Total efectivo / transf.: ${formatearPrecio(totalTransf)}`
    ].join('\n');

    abrirWhatsApp(mensaje);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-zinc-950 border-l border-zinc-800 w-full max-w-md h-full flex flex-col justify-between p-6"
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <h3 className="font-black text-white text-lg flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-[#4777ff]" />
              <span>Tu pedido ({totalItems})</span>
            </h3>
            <button onClick={onClose} className="text-zinc-400 hover:text-white cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          {carrito.length === 0 ? (
            <p className="text-zinc-500 text-sm text-center py-16">
              Todavía no agregaste productos.
            </p>
          ) : (
            <div className="mt-4 space-y-3 max-h-[60vh] overflow-y-auto pr-1">
              {carrito.map((item) => (
                <div
                  key={item.id}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-white truncate">{item.nombre}</p>
                    <p className="text-sm font-black text-[#4777ff] mt-0.5">
                      {formatearPrecio(item.precio * item.cantidad)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onChangeQty(item.id, -1)}
                      className="w-7 h-7 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-white w-4 text-center">
                      {item.cantidad}
                    </span>
                    <button
                      onClick={() => onChangeQty(item.id, 1)}
                      className="w-7 h-7 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {carrito.length > 0 && (
          <div className="pt-4 border-t border-zinc-800 space-y-3">
            <div className="flex justify-between text-sm text-zinc-300">
              <span>Total lista</span>
              <span className="font-bold text-white">{formatearPrecio(totalLista)}</span>
            </div>
            <div className="flex justify-between text-sm text-emerald-400">
              <span>Efectivo / Transferencia</span>
              <span className="font-black text-lg">{formatearPrecio(totalTransf)}</span>
            </div>
            <button
              onClick={enviarPedido}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl transition cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Enviar pedido por WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}