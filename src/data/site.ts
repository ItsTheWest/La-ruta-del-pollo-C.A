export const site = {
  name: 'La Ruta del Pollo',
  legal: 'Distribuidora La Ruta del Pollo, C.A.',
  rif: 'J-29388398-9',
  whatsapp: '584125989180', // número del enlace wa.link/obgu95 de la cuenta de Instagram
  phoneLabel: '0412-5989180',
  instagram: 'larutadelpolloccs',
  instagramUrl: 'https://www.instagram.com/larutadelpolloccs/',
  address: 'Quinta Crespo, Caracas',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Quinta+Crespo+Caracas',
  hours: 'Lunes a miércoles · 6:00 am a 3:00 pm',
  minMayor: '20 kg',
  followers: '27.9 mil',
  posts: '935',
};

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export type Product = { id: string; name: string; desc: string; cat: string; unit: string; tag?: string };

export const categories = [
  { id: 'pollo', name: 'Pollo', desc: 'Aves beneficiadas frescas, enteras y por presas.' },
  { id: 'embutidos', name: 'Embutidos y fiambres', desc: 'Jamones, tender y salchichas para tu mesa o tu negocio.' },
  { id: 'huevos', name: 'Huevos', desc: 'Cartones y cajas para detal y mayor.' },
];

export const products: Product[] = [
  { id: 'pollo-entero', name: 'Pollo entero', desc: 'Ave beneficiada, empacada y lista para la cocina.', cat: 'pollo', unit: 'kg', tag: 'Más pedido' },
  { id: 'muslos', name: 'Muslos', desc: 'Guisados, fritos o al horno. Bien doraditos.', cat: 'pollo', unit: 'kg' },
  { id: 'milanesa', name: 'Milanesa de pollo', desc: 'Pechuga fresca para milanesa, lista para empanizar.', cat: 'pollo', unit: 'kg' },
  { id: 'pollo-grande', name: 'Pollo en grande', desc: 'Piezas grandes para asegurar la mesa en fechas especiales.', cat: 'pollo', unit: 'kg' },
  { id: 'jamon-ahumado', name: 'Jamón ahumado tipo tender', desc: 'Jamón cocido superior, ideal para temporada.', cat: 'embutidos', unit: 'unidad', tag: 'Temporada' },
  { id: 'salchichas', name: 'Salchichas', desc: 'Paquetes para detal o para tu local.', cat: 'embutidos', unit: 'paquete' },
  { id: 'huevos', name: 'Huevos', desc: 'Cartones y cajas, según lo que necesites.', cat: 'huevos', unit: 'cartón' },
];
