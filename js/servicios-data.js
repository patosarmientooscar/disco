// Datos de servicios.html. Se cambian aquí, sin tocar el resto del código.
// BORRADOR: textos de sectores pendientes de revisar (PENDIENTES.md). Los textos del proceso (bento) están en
// servicios.html.

// Para quién (BORRADOR). photos: [principal, segunda] (BJ). La rueda tiene 10 tarjetas para 5 sectores: las 5 primeras
// llevan la principal y sus copias (las 5 de después), la segunda, así que no se ven dos fotos iguales. La tarjeta plana
// / activa, su pie, la fila de movimiento reducido y el reflejo del destello usan la principal. pos: object-position
// (el foco) de cada foto en la tarjeta, que es apaisada (1,65:1): en las verticales, a la cara o al plato. sm: su versión
// de 800 px (las de 1600; la tarjeta se pinta a 270–490 px), que sirve el srcset.
export const sectors = [
  { name: 'Restaurantes y gastronomía', text: 'Platos, espacios y equipo. Contenido que abre el apetito.', photos: [
    { src: 'assets/servicios/sectores/restaurantes-toom-kebab.webp', w: 900, h: 1600, pos: '50% 45%', alt: 'Dos brochetas de kofta a la brasa sobre arroz, en Toóm' },
    { src: 'assets/servicios/sectores/restaurantes-toom-cocina.webp', w: 900, h: 1600, pos: '50% 22%', alt: 'Cocinero con sombrero de paja en la cocina de Toóm' },
  ] },
  { name: 'Eventos, fiestas y noche', text: 'Aftermovies, foto de ambiente y reels en el mismo día.', photos: [
    { src: 'assets/portfolio/cachondeo/cachondeo-13-1000.webp', w: 1000, h: 667, pos: '50% 40%', alt: 'Dos chicas riendo y cantando, una con el micro y otra con la bufanda del Getafe' },
    { src: 'assets/portfolio/55b/55b-16-1000.webp', w: 750, h: 1000, pos: '50% 12%', alt: 'En blanco y negro: pareja posando bajo el letrero de 55B' },
  ] },
  { name: 'Marcas, moda y producto', text: 'Campañas, lookbooks y producto con dirección de arte.', photos: [
    { src: 'assets/servicios/sectores/marcas-padel.webp', sm: 'assets/servicios/sectores/marcas-padel-800.webp', w: 1600, h: 900, pos: '62% 50%', alt: 'Chico sin camiseta jugando al pádel contra un cielo azul' },
    { src: 'assets/servicios/sectores/marcas-exterior.webp', sm: 'assets/servicios/sectores/marcas-exterior-800.webp', w: 1600, h: 900, pos: '47% 50%', alt: 'Chico con los brazos abiertos en lo alto de una roca, con la sierra detrás' },
  ] },
  { name: 'Empresas y artistas', text: 'Vídeo corporativo, entrevistas, retratos y contenido para redes.', photos: [
    { src: 'assets/servicios/sectores/artistas-directo.webp', sm: 'assets/servicios/sectores/artistas-directo-800.webp', w: 1600, h: 900, pos: '55% 50%', alt: 'En blanco y negro, retrato de un artista entre carteles y pantallas de un directo' },
    { src: 'assets/portfolio/esb/esb-portada-1000.webp', w: 1000, h: 562, pos: '45% 50%', alt: 'Tres chicos en un sofá de coche antiguo, entre matrículas y carteles' },
  ] },
  { name: 'Eventos deportivos', text: 'Cobertura en directo, highlights y foto de acción.', photos: [
    { src: 'assets/servicios/sectores/deportes-rugby.webp', sm: 'assets/servicios/sectores/deportes-rugby-800.webp', w: 1600, h: 900, pos: '65% 50%', alt: 'Jugador de rugby con la camiseta azul del número 10 chutando en el campo' },
    { src: 'assets/servicios/sectores/deportes-melee.webp', sm: 'assets/servicios/sectores/deportes-melee-800.webp', w: 1600, h: 900, pos: '50% 60%', alt: 'Melé de rugby entre jugadores de rojo y de azul' },
  ] },
];

// Tres oficios, panel Edición (js/oficios.js): antes / después con fotos reales. Cada pareja es LA MISMA foto sin editar
// (antes) y editada (después). Para añadir una:
//   · las dos con el mismo encuadre exacto y el mismo tamaño (si no, la cortinilla no casa);
//   · webp de 2000 px de ancho + su versión de 1000 px (-1000.webp), en assets/servicios/post/;
//   · ancho y alto (w, h) de la grande; alt: qué se ve, corto; nota: la etiqueta de la esquina (opcional);
//   · foco (opcional): el punto que manda al recortar la foto al panel ('50% 45%' si no se pone).
// Con una sola pareja no se ve la tira de miniaturas; con 2–8, sí (una por pareja, en este orden).
export const edicionPares = [
  {
    antes: 'assets/servicios/post/post-antes.webp',
    antesSm: 'assets/servicios/post/post-antes-1000.webp',
    despues: 'assets/servicios/post/post-despues.webp',
    despuesSm: 'assets/servicios/post/post-despues-1000.webp',
    w: 2000,
    h: 1500,
    alt: 'Cuatro amigas cantando y riendo con un micro en una fiesta',
    foco: '50% 30%',
    nota: 'RAW → DISCO GRADE',
  },
];
