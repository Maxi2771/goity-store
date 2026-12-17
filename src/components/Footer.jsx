import React from 'react';
import { STORE_CONFIG } from '../config/storeConfig';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 py-8 text-center text-xs text-zinc-500">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-bold text-zinc-300">
          {STORE_CONFIG.nombre} · {STORE_CONFIG.handle}
        </span>
        <span>{STORE_CONFIG.ubicacion}</span>
        <span>© 2026</span>
      </div>
    </footer>
  );
}