import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import CartDrawer from '../components/CartDrawer';
import TrustSection from '../components/TrustSection';
import FaqSection from '../components/FaqSection';
import Footer from '../components/Footer';
import { CATEGORIAS } from '../data/productosIniciales';
import ReviewsSection from '../components/ReviewsSection';
export default function Home({ productos, resenas, carrito, onAddToCart, onChangeQty }) {
  const [categoria, setCategoria] = useState('Todo');
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('destacados');
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [productoActivo, setProductoActivo] = useState(null);

  const filtrados = useMemo(() => {
    const texto = busqueda.toLowerCase();
    const lista = productos.filter((p) => {
      const okCat = categoria === 'Todo' || p.categoria === categoria;
      const okTxt =
        p.nombre.toLowerCase().includes(texto) ||
        p.resumen.toLowerCase().includes(texto) ||
        p.sku.toLowerCase().includes(texto);
      return okCat && okTxt;
    });

    if (orden === 'menor') return [...lista].sort((a, b) => a.precio - b.precio);
    if (orden === 'mayor') return [...lista].sort((a, b) => b.precio - a.precio);
    return [...lista].sort((a, b) => Number(b.destacado) - Number(a.destacado));
  }, [productos, categoria, busqueda, orden]);

  const totalItems = carrito.reduce((acc, i) => acc + i.cantidad, 0);

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-zinc-100 font-sans">
      <Navbar totalItems={totalItems} onOpenCart={() => setCarritoAbierto(true)} />
      <Hero />

      <main id="catalogo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {CATEGORIAS.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoria(cat)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                    categoria === cat
                      ? 'bg-white text-[#0A0A0C]'
                      : 'bg-[#111115] border border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          <div className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar modelo o SKU..."
                className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#4777ff] rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-zinc-500 outline-none"
              />
            </div>

            <select
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
              className="bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs font-bold text-zinc-300 outline-none focus:border-[#4777ff]"
            >
              <option value="destacados">Destacados</option>
              <option value="menor">Menor precio</option>
              <option value="mayor">Mayor precio</option>
            </select>
          </div>
        </div>

        {filtrados.length === 0 ? (
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-12 text-center text-zinc-500 text-sm">
            No encontramos productos que coincidan con tu búsqueda.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
            {filtrados.map((prod) => (
              <ProductCard
                key={prod.id}
                producto={prod}
                onAddToCart={(p) => {
                  onAddToCart(p);
                  setCarritoAbierto(true);
                }}
                onVerDetalle={setProductoActivo}
              />
            ))}
          </div>
        )}
      </main>

      <TrustSection />
      <ReviewsSection resenas="{resenas}"/>
      <FaqSection />
      <Footer />

      <ProductModal
        producto={productoActivo}
        onClose={() => setProductoActivo(null)}
        onAddToCart={(p) => {
          onAddToCart(p);
          setCarritoAbierto(true);
        }}
      />

      <CartDrawer
        abierto={carritoAbierto}
        onClose={() => setCarritoAbierto(false)}
        carrito={carrito}
        onChangeQty={onChangeQty}
      />
    </div>
  );
}