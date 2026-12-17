import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Store, Lock, X, Star } from 'lucide-react';
import { STORE_CONFIG, formatearPrecio } from '../config/storeConfig';
import { CATEGORIAS } from '../data/productosIniciales';


const FORM_VACIO = {
  nombre: '',
  sku: '',
  categoria: 'Calculadoras',
  precio: '',
  precioTransferencia: '',
  resumen: '',
  descripcion: '',
  imagen: '',
  stock: true
};

const RESENA_VACIA = {
  cliente: '',
  zona: '',
  producto: '',
  estrellas: 5,
  comentario: '',
  foto: ''
};

export default function Admin({ productos, setProductos, resenas, setResenas }) {
  const [auth, setAuth] = useState(sessionStorage.getItem('goity_auth') === 'ok');
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const [tab, setTab] = useState('productos');
  const [form, setForm] = useState(FORM_VACIO);
  const [editId, setEditId] = useState(null);
  const [formResena, setFormResena] = useState(RESENA_VACIA);

  const validarPin = (e) => {
    e.preventDefault();
    if (pin === STORE_CONFIG.adminPin) {
      sessionStorage.setItem('goity_auth', 'ok');
      setAuth(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  const guardarProducto = (e) => {
    e.preventDefault();
    if (!form.nombre || !form.precio) return;

    const datos = {
      sku: form.sku || `GT-${Math.floor(100 + Math.random() * 900)}`,
      nombre: form.nombre,
      categoria: form.categoria,
      precio: Number(form.precio),
      precioTransferencia: Number(form.precioTransferencia) || Number(form.precio),
      resumen: form.resumen || 'Producto nuevo en caja',
      descripcion: form.descripcion || 'Consultanos por WhatsApp para más detalles.',
      imagen: form.imagen || 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
      stock: form.stock
    };

    if (editId) {
      setProductos((prev) =>
        prev.map((p) => (p.id === editId ? { ...p, ...datos } : p))
      );
      setEditId(null);
    } else {
      setProductos((prev) => [
        { id: Date.now(), ...datos, specs: ['Original en caja', 'Entrega a coordinar'], destacado: false },
        ...prev
      ]);
    }
    setForm(FORM_VACIO);
  };

  const cargarParaEditar = (p) => {
    setEditId(p.id);
    setForm({
      nombre: p.nombre,
      sku: p.sku || '',
      categoria: p.categoria,
      precio: p.precio,
      precioTransferencia: p.precioTransferencia || '',
      resumen: p.resumen || '',
      descripcion: p.descripcion || '',
      imagen: p.imagen || '',
      stock: p.stock
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const guardarResena = (e) => {
    e.preventDefault();
    if (!formResena.cliente || !formResena.comentario) return;
    setResenas((prev) => [
      { id: Date.now(), ...formResena, estrellas: Number(formResena.estrellas) },
      ...prev
    ]);
    setFormResena(RESENA_VACIA);
  };

  if (!auth) {
    return (
      <div className="min-h-screen bg-[#0A0A0C] flex items-center justify-center p-4">
        <form
          onSubmit={validarPin}
          className="bg-[#111115] border border-white/10 rounded-2xl p-8 w-full max-w-sm space-y-4"
        >
          <div className="w-11 h-11 rounded-xl bg-[#4777ff]/15 text-[#4777ff] flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-black text-white text-center">Panel {STORE_CONFIG.nombre}</h1>
          <input
            type="password"
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              setError(false);
            }}
            placeholder="Clave de acceso"
            autoFocus
            className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#4777ff]"
          />
          {error && <p className="text-xs text-rose-400 text-center">Clave incorrecta</p>}
          <button
            type="submit"
            className="w-full bg-[#4777ff] hover:bg-[#3865e6] text-white font-bold py-3 rounded-xl cursor-pointer"
          >
            Ingresar
          </button>
          <Link to="/" className="block text-center text-xs text-zinc-500 hover:text-white">
            ← Volver a la tienda
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-zinc-100 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-black text-white">Gestión · {STORE_CONFIG.nombre}</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sessionStorage.removeItem('goity_auth');
                setAuth(false);
              }}
              className="text-xs font-bold text-zinc-400 hover:text-white px-3 py-2 cursor-pointer"
            >
              Salir
            </button>
            <Link
              to="/"
              className="flex items-center gap-2 bg-[#111115] border border-white/10 hover:border-white/25 text-xs font-bold px-4 py-2.5 rounded-full"
            >
              <Store className="w-4 h-4 text-[#4777ff]" />
              <span>Ver tienda</span>
            </Link>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab('productos')}
            className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
              tab === 'productos' ? 'bg-white text-[#0A0A0C]' : 'bg-[#111115] text-zinc-400 border border-white/10'
            }`}
          >
            Productos ({productos.length})
          </button>
          <button
            onClick={() => setTab('resenas')}
            className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
              tab === 'resenas' ? 'bg-white text-[#0A0A0C]' : 'bg-[#111115] text-zinc-400 border border-white/10'
            }`}
          >
            Entregas / Reseñas ({resenas.length})
          </button>
        </div>

        {tab === 'productos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={guardarProducto}
              className="lg:col-span-4 bg-[#111115] border border-white/10 rounded-2xl p-5 space-y-3 h-fit"
            >
              <div className="flex items-center justify-between mb-1">
                <h2 className="font-bold text-white flex items-center gap-2 text-sm">
                  {editId ? <Pencil className="w-4 h-4 text-[#4777ff]" /> : <Plus className="w-4 h-4 text-[#4777ff]" />}
                  <span>{editId ? 'Editar producto' : 'Nuevo producto'}</span>
                </h2>
                {editId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditId(null);
                      setForm(FORM_VACIO);
                    }}
                    className="text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <input
                required
                placeholder="Nombre *"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#4777ff]"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={form.categoria}
                  onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                  className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#4777ff]"
                >
                  {CATEGORIAS.filter((c) => c !== 'Todo').map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <input
                  placeholder="SKU"
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#4777ff]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  required
                  placeholder="Precio lista *"
                  value={form.precio}
                  onChange={(e) => setForm({ ...form, precio: e.target.value })}
                  className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#4777ff]"
                />
                <input
                  type="number"
                  placeholder="Precio transf."
                  value={form.precioTransferencia}
                  onChange={(e) => setForm({ ...form, precioTransferencia: e.target.value })}
                  className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#4777ff]"
                />
              </div>
              <input
                placeholder="Resumen corto"
                value={form.resumen}
                onChange={(e) => setForm({ ...form, resumen: e.target.value })}
                className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#4777ff]"
              />
              <input
                placeholder="URL de imagen"
                value={form.imagen}
                onChange={(e) => setForm({ ...form, imagen: e.target.value })}
                className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#4777ff]"
              />
              <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.checked })}
                />
                En stock disponible
              </label>
              <button
                type="submit"
                className="w-full bg-[#4777ff] hover:bg-[#3865e6] text-white font-bold py-2.5 rounded-xl cursor-pointer"
              >
                {editId ? 'Guardar cambios' : 'Agregar producto'}
              </button>
            </form>

            <div className="lg:col-span-8 space-y-3">
              {productos.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#111115] border border-white/8 rounded-2xl p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={p.imagen}
                      alt={p.nombre}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 bg-zinc-950"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#4777ff] font-bold">{p.categoria}</p>
                      <p className="text-sm font-bold text-white truncate">{p.nombre}</p>
                      <p className="text-xs text-zinc-400">
                        {formatearPrecio(p.precio)} · {p.stock ? 'En stock' : 'Sin stock'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => cargarParaEditar(p)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-200 cursor-pointer"
                      title="Editar"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setProductos((prev) => prev.filter((x) => x.id !== p.id))}
                      className="p-2 rounded-lg bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 cursor-pointer"
                      title="Eliminar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'resenas' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={guardarResena}
              className="lg:col-span-4 bg-[#111115] border border-white/10 rounded-2xl p-5 space-y-3 h-fit"
            >
              <h2 className="font-bold text-white flex items-center gap-2 text-sm mb-1">
                <Star className="w-4 h-4 text-amber-400" />
                <span>Nueva entrega / reseña</span>
              </h2>
              <input
                required
                placeholder="Nombre del cliente *"
                value={formResena.cliente}
                onChange={(e) => setFormResena({ ...formResena, cliente: e.target.value })}
                className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#4777ff]"
              />
              <input
                placeholder="Zona (ej: Caballito, CABA)"
                value={formResena.zona}
                onChange={(e) => setFormResena({ ...formResena, zona: e.target.value })}
                className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#4777ff]"
              />
              <input
                placeholder="Producto entregado"
                value={formResena.producto}
                onChange={(e) => setFormResena({ ...formResena, producto: e.target.value })}
                className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#4777ff]"
              />
              <input
                placeholder="URL de foto de entrega"
                value={formResena.foto}
                onChange={(e) => setFormResena({ ...formResena, foto: e.target.value })}
                className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#4777ff]"
              />
              <textarea
                rows="3"
                required
                placeholder="Comentario del cliente *"
                value={formResena.comentario}
                onChange={(e) => setFormResena({ ...formResena, comentario: e.target.value })}
                className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#4777ff]"
              />
              <button
                type="submit"
                className="w-full bg-[#4777ff] hover:bg-[#3865e6] text-white font-bold py-2.5 rounded-xl cursor-pointer"
              >
                Publicar entrega
              </button>
            </form>

            <div className="lg:col-span-8 space-y-3">
              {resenas.map((r) => (
                <div
                  key={r.id}
                  className="bg-[#111115] border border-white/8 rounded-2xl p-4 flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    {r.foto && (
                      <img src={r.foto} alt={r.cliente} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white">{r.cliente} <span className="text-zinc-500 font-normal">· {r.zona}</span></p>
                      <p className="text-[11px] text-[#4777ff]">{r.producto}</p>
                      <p className="text-xs text-zinc-400 mt-1 line-clamp-2">"{r.comentario}"</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setResenas((prev) => prev.filter((x) => x.id !== r.id))}
                    className="p-2 rounded-lg bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}