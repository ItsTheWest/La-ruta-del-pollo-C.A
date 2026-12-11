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

export const img = (name: string) => `/img/fotos/${name}.webp`;

export type Product = { id: string; name: string; desc: string; cat: string; unit: string; image: string; alt: string; tag?: string };

export const categories = [
  { id: 'pollo', name: 'Pollo', desc: 'Aves beneficiadas frescas, enteras y por presas.', image: 'pollo-entero', alt: 'Pollo entero crudo sobre una tabla de cortar con hierbas' },
  { id: 'embutidos', name: 'Embutidos y fiambres', desc: 'Jamones, tender y salchichas para tu mesa o tu negocio.', image: 'jamon', alt: 'Jamón en lonchas sobre una tabla de madera' },
  { id: 'huevos', name: 'Huevos', desc: 'Cartones y cajas para detal y mayor.', image: 'huevos', alt: 'Huevos de gallina marrones en un cartón' },
];

export const products: Product[] = [
  { id: 'pollo-entero', name: 'Pollo entero', desc: 'Ave beneficiada, empacada y lista para la cocina.', cat: 'pollo', unit: 'kg', image: 'pollo-entero', alt: 'Pollo entero crudo sobre una tabla de cortar', tag: 'Más pedido' },
  { id: 'muslos', name: 'Muslos', desc: 'Guisados, fritos o al horno. Bien doraditos.', cat: 'pollo', unit: 'kg', image: 'muslos', alt: 'Trozos de pollo crudo sobre una tabla de madera' },
  { id: 'milanesa', name: 'Milanesa de pollo', desc: 'Pechuga fresca para milanesa, lista para empanizar.', cat: 'pollo', unit: 'kg', image: 'milanesa', alt: 'Dos pechugas de pollo crudas en un tazón' },
  { id: 'pollo-grande', name: 'Pollo en grande', desc: 'Piezas grandes para asegurar la mesa en fechas especiales.', cat: 'pollo', unit: 'kg', image: 'pollo-grande', alt: 'Pollo crudo grande junto a verduras' },
  { id: 'jamon-ahumado', name: 'Jamón ahumado tipo tender', desc: 'Jamón cocido superior, ideal para temporada.', cat: 'embutidos', unit: 'unidad', image: 'jamon', alt: 'Jamón loncheado sobre una tabla de cortar', tag: 'Temporada' },
  { id: 'salchichas', name: 'Salchichas', desc: 'Paquetes para detal o para tu local.', cat: 'embutidos', unit: 'paquete', image: 'salchichas', alt: 'Salchichas sobre una tabla de madera con romero' },
  { id: 'huevos', name: 'Huevos', desc: 'Cartones y cajas, según lo que necesites.', cat: 'huevos', unit: 'cartón', image: 'huevos', alt: 'Cartón de huevos marrones' },
];
