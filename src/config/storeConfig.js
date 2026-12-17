export const STORE_CONFIG = {
  nombre: 'Goity Store',
  handle: '@goity.store',
  whatsappNumber: '5491125003161',
  telefonoVisible: '11 2500-3161',
  adminPin: 'GOITY2026',
  ubicacion: 'CABA y GBA · Entregas en facultades y puntos de encuentro'
};

export const abrirWhatsApp = (texto) => {
  const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
};

export const formatearPrecio = (valor) => {
  return `$${Number(valor).toLocaleString('es-AR')}`;
};