import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Admin from './pages/Admin';
import { PRODUCTOS_INICIALES, RESENAS_INICIALES } from './data/productosIniciales';

export default function App() {
  const [productos, setProductos] = useState(() => {
    const saved = localStorage.getItem('goity_productos');
    return saved ? JSON.parse(saved) : PRODUCTOS_INICIALES;
  });

  const [resenas, setResenas] = useState(() => {
    const saved = localStorage.getItem('goity_resenas');
    return saved ? JSON.parse(saved) : RESENAS_INICIALES;
  });

  const [carrito, setCarrito] = useState(() => {
    const saved = localStorage.getItem('goity_carrito');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('goity_productos', JSON.stringify(productos));
  }, [productos]);

  useEffect(() => {
    localStorage.setItem('goity_resenas', JSON.stringify(resenas));
  }, [resenas]);

  useEffect(() => {
    localStorage.setItem('goity_carrito', JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (producto) => {
    if (!producto.stock) return;
    setCarrito((prev) => {
      const existe = prev.find((i) => i.id === producto.id);
      if (existe) {
        return prev.map((i) => (i.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i));
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const cambiarCantidad = (id, delta) => {
    setCarrito((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad + delta } : item))
        .filter((item) => item.cantidad > 0)
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
            productos={productos}
            resenas={resenas}
            carrito={carrito}
            onAddToCart={agregarAlCarrito}
            onChangeQty={cambiarCantidad}
          />
          }
        />
        <Route
          path="/goity-admin"
          element={
            <Admin
              productos={productos}
              setProductos={setProductos}
              resenas={resenas}
              setResenas={setResenas}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}