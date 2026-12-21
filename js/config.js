// Datos de contacto — rellenar con los reales antes de publicar.
export const config = {
  whatsapp: {
    phone: '34600000000', // formato internacional sin + ni espacios
    message: 'Hola disco.es, quiero pedir presupuesto para',
  },
  instagram: {
    handle: '@disco.es',
    url: 'https://www.instagram.com/disco.es/',
  },
  email: 'equipo@discoproduccion.com',
  siteUrl: 'https://discoproduccion.com', // (para og:url / canonical; el SEO lo genera tools/site.mjs → SITE_URL)
  city: 'Madrid',
  // (el footer del editor, en legacy/footer-editor/, sacaba de aquí estos datos; lo que esté vacío sale como [HUECO])
  phone: '',            // [TU TELÉFONO] visible, p. ej. '+34 600 000 000'
  responseTime: '',     // [TIEMPO DE RESPUESTA], p. ej. 'menos de 24 h'  (contacto: "te respondemos en …"; vacío = "muy pronto")
  // EmailJS (opcional; js/contact.js lo usa solo con contactForm.provider = 'emailjs' y estas claves puestas; si no,
  // FormSubmit, abajo). Pasos para rellenarlas: docs/emailjs/LEEME.md
  emailjs: { publicKey: '', serviceId: '', templateId: '', autoReplyTemplateId: '' },
  // a quién llega el AVISO de cada formulario (js/contact.js; pasos: docs/contacto.md). provider:
  //   'web3forms' (por defecto, AV): https://web3forms.com, sin activación por correo. web3formsKey: su Access Key
  //     (pública por diseño: puede ir en el código del navegador). El destino lo fija la Key (el correo con el que se
  //     creó); `to` aquí es solo informativo. Sin Key puesta, se usa FormSubmit (abajo) para no dejar el formulario mudo.
  //   'formsubmit' (alternativa: https://formsubmit.co): envía a `alias` (el código que da FormSubmit tras activar el
  //     email) o, si está vacío, a `to`; cc: copia de cada aviso (_cc).
  //   'emailjs' (alternativa: solo si arriba están sus claves; si no, FormSubmit).
  // (AW: la Key se creó con equipo@discoproduccion.com: los avisos llegan ahí)
  contactForm: { provider: 'web3forms', web3formsKey: 'e6145629-48ad-4814-b136-8f5f10c5ba7b', to: 'equipo@discoproduccion.com', alias: '' },
  // qué datos son reales: con false, ese botón o dato NO se pinta (nada de enlaces a 34600000000)
  ready: { whatsapp: false, phone: false },
  // prueba social de la home (js/home-close.js): solo datos REALES. Con los dos arrays vacíos la sección no existe.
  //   logos: [{ src: 'assets/clientes/casa-lola.svg', alt: 'Casa Lola' }]
  //   quotes: [{ text: '...', name: 'Lola Pérez', business: 'Casa Lola' }]  (máximo 3)
  proof: { logos: [], quotes: [] },
  // redes del footer (js/fin.js: iconos de Instagram y TikTok + el usuario): solo salen las que tienen url
  socials: [
    { name: 'Instagram', handle: '@disco.es', url: 'https://www.instagram.com/disco.es/' },
    { name: 'TikTok', handle: '@disco.es', url: 'https://www.tiktok.com/@disco.es' }, // confirmar con disco
    { name: 'YouTube', handle: '[TU CANAL DE YOUTUBE]', url: '' },
    { name: 'LinkedIn', handle: '[TU PÁGINA DE LINKEDIN]', url: '' },
  ],

  // Loading: lo que se precarga de verdad (el nivel del agua refleja su carga) y su duración mínima.
  intro: {
    // la foto del flash de la intro (la del hero también cuenta: js/intro-loader.js espera al <img> del hero, con la
    // versión que haya elegido su <picture>; BA)
    images: ['assets/intro/flash-burst.webp'],
    minSeconds: 2.6,
  },

  // Hero de las páginas interiores (js/page-hero.js): el vídeo de fondo de cada una. video: el de 1920; videoSm: el
  // de < 900 px o con ahorro de datos; poster: su primer fotograma (o el de `start`, en s); pos: encuadre
  // (object-position); fps: los del vídeo (el timecode del hero es el real); star: false = sin el destello 3D.
  pageHeroes: {
    servicios: { video: 'assets/paginas/servicios-bg-hq.mp4', videoSm: 'assets/paginas/servicios-bg-hq-1280.mp4', poster: 'assets/paginas/servicios-poster-hq.webp', pos: '50% 50%', start: 0, fps: 30 },
    // la bola real etalonada en naranja, v3 (solo la parte oscura, grande, estabilizada y con la exposición constante;
    // bucle perfecto de 3,17 s): 2560 en horizontal (1280 con ahorro de datos, conexión lenta o un móvil en horizontal) y su versión
    // vertical; pos: el centro de la bola en cada una, medido en su póster (nunca se sale del encuadre). always: gira
    // siempre (js/page-hero.js). Sin destello (js/portfolio-hero.js). Los de antes, en legacy/portfolio-hero-bola-v2/
    // y legacy/portfolio-hero-bola-azul/
    portfolio: {
      video: 'assets/portfolio/hero/bola-v3.mp4', videoSm: 'assets/portfolio/hero/bola-v3-1280.mp4', poster: 'assets/portfolio/hero/bola-v3-poster-1920.webp',
      videoPortrait: 'assets/portfolio/hero/bola-v3-vertical.mp4', posterPortrait: 'assets/portfolio/hero/bola-v3-vertical-poster.webp',
      pos: '64% 53%', posPortrait: '47% 42%', start: 0, fps: 24, star: false, always: true,
    },
  },

  // (LEGACY PRE-HERO: la configuración de la secuencia de frames de la cámara está en la historia de git.)
};

export const whatsappUrl = () =>
  `https://wa.me/${config.whatsapp.phone}?text=${encodeURIComponent(config.whatsapp.message)}`;
