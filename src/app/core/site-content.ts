import { Injectable } from '@angular/core';

export interface NavItem {
  id: string;
  label: string;
  icon: string;
}

export interface Benefit {
  icon: string;
  title: string;
  text: string;
}

export interface Offer {
  icon: string;
  title: string;
  text: string;
  features: string[];
  /** Precio que aparece abajo, encima de la franja blanca. */
  price: string;
  priceNote: string;
  /** 0–100: relleno de la franja inferior (nivel / alcance). */
  level: number;
  featured?: boolean;
}

export interface Step {
  icon: string;
  title: string;
  text: string;
  time: string;
}

export interface WorkSlide {
  /** Ruta de la captura dentro de /public. */
  src: string;
  device: 'desktop' | 'mobile';
  caption: string;
}

export interface Work {
  name: string;
  sector: string;
  kind: string;
  cover: string;
  summary: string;
  tags: string[];
  slides: WorkSlide[];
}

export interface Testimonial {
  company: string;
  icon: string;
  author: string;
  role: string;
  quote: string;
  source: string;
}

@Injectable({
  providedIn: 'root',
})
export class SiteContent {
  readonly brand = 'Lienzo Studio';

  readonly contact = {
    owner: 'Juan Ramón de León Martín',
    phone: '+34 611 44 68 09',
    phoneHref: 'tel:+34611446809',
    email: 'juanramondeleonmartin@gmail.com',
    linkedin: 'https://www.linkedin.com/in/juan-ram%C3%B3n-de-le%C3%B3n-mart%C3%ADn-918388343/',
    github: 'https://github.com/JuanRamon245',
    city: 'Valladolid · Murcia · En remoto para toda España',
    hours: 'Lunes a viernes · 9:00 – 19:00',
  };

  readonly nav: NavItem[] = [
    { id: 'inicio', label: 'Inicio', icon: 'home' },
    { id: 'servicios', label: 'Servicios y paquetes', icon: 'layers' },
    { id: 'metodologia', label: 'Metodología', icon: 'compass' },
    { id: 'trabajos', label: 'Nuestros trabajos', icon: 'grid' },
    { id: 'opiniones', label: 'Opiniones', icon: 'star' },
  ];

  readonly benefits: Benefit[] = [
    {
      icon: 'eye',
      title: 'Te encuentran',
      text: 'Cuando alguien busca lo que ofreces en Google o en Maps, tu negocio aparece con su información, sus horarios y su forma de contacto. Abierto las 24 horas, también cuando tú no lo estás.',
    },
    {
      icon: 'shield',
      title: 'Generas confianza',
      text: 'Antes de llamar, el cliente te busca. Una web cuidada, con tus trabajos y las opiniones de otros clientes, transmite que detrás hay un negocio serio y profesional.',
    },
    {
      icon: 'target',
      title: 'Consigues clientes',
      text: 'Formularios, botón de WhatsApp y llamadas directas: cada página está pensada para que quien entra termine pidiendo presupuesto, reservando o comprando.',
    },
    {
      icon: 'clock',
      title: 'Ahorras tiempo',
      text: 'Las preguntas de siempre (precios, servicios, cómo llegar) quedan resueltas en la web. Menos llamadas repetidas y más tiempo para atender a tus clientes.',
    },
  ];

  readonly services: Offer[] = [
    {
      icon: 'pencil',
      title: 'Diseño web a medida',
      text: 'Diseñamos tu web desde cero a partir de tu marca: estructura, textos, tipografías y prototipo navegable antes de programar nada.',
      features: [
        'Prototipo en Figma',
        'Adaptada a móvil, tablet y ordenador',
        'Dos rondas de cambios',
      ],
      price: 'Desde 270 €',
      priceNote: 'Diseño entregado en 1–2 semanas',
      level: 30,
    },
    {
      icon: 'code',
      title: 'Desarrollo web',
      text: 'Convertimos el diseño en una web rápida y segura con Angular, o con WordPress si prefieres editarla tú. Incluye dominio, hosting y certificado SSL el primer año.',
      features: [
        'Carga rápida y buen rendimiento',
        'Formulario de contacto y WhatsApp',
        'Panel para editar contenidos',
      ],
      price: 'Desde 490 €',
      priceNote: 'Hosting y dominio 1.er año incluidos',
      level: 55,
    },
    {
      icon: 'cart',
      title: 'Tienda online',
      text: 'Catálogo, carrito, pagos con tarjeta y Bizum, gastos de envío y avisos por correo. Te enseñamos a gestionar pedidos y productos tú mismo.',
      features: [
        'Pasarela de pago segura',
        'Gestión de stock y pedidos',
        'Formación de 1 hora incluida',
      ],
      price: 'Desde 920 €',
      priceNote: 'Hasta 50 productos cargados',
      level: 85,
    },
    {
      icon: 'search',
      title: 'Posicionamiento SEO',
      text: 'Ajustamos la web para que Google entienda qué haces y dónde: palabras clave, ficha de Google Business, velocidad y datos estructurados.',
      features: [
        'Auditoría inicial',
        'Alta en Google Business y Search Console',
        'Informe de resultados',
      ],
      price: 'Desde 150 €',
      priceNote: 'Pago único por puesta a punto',
      level: 20,
    },
    {
      icon: 'wrench',
      title: 'Mantenimiento',
      text: 'Nos encargamos de que tu web siga funcionando: actualizaciones, copias de seguridad, seguridad y pequeños cambios de contenido cada mes.',
      features: [
        'Copias de seguridad semanales',
        'Hasta 1 h de cambios al mes',
        'Respuesta en menos de 48 h',
      ],
      price: '33 € / mes',
      priceNote: 'Sin permanencia',
      level: 15,
    },
    {
      icon: 'device',
      title: 'Rediseño de tu web',
      text: '¿Ya tienes web pero se ve antigua o no funciona bien en el móvil? La renovamos conservando tu dominio, tus contenidos y lo que ya posiciona en Google.',
      features: [
        'Análisis de la web actual',
        'Migración de contenidos',
        'Redirecciones sin perder visitas',
      ],
      price: 'Desde 390 €',
      priceNote: 'Según el tamaño de la web actual',
      level: 42,
    },
  ];

  readonly packages: Offer[] = [
    {
      icon: 'rocket',
      title: 'Paquete Esencial',
      text: 'Una landing page de una sola página para presentar tu negocio y empezar a recibir contactos cuanto antes.',
      features: [
        'Web de una página con hasta 5 bloques',
        'Formulario, WhatsApp y mapa',
        'Dominio, hosting y SSL el 1.er año',
        'SEO básico y alta en Google',
      ],
      price: '680 €',
      priceNote: 'Pago único · lista en 7–10 días',
      level: 39,
    },
    {
      icon: 'building',
      title: 'Paquete Profesional',
      text: 'La web corporativa completa para negocios que quieren mostrar servicios, trabajos y opiniones con su propia imagen.',
      features: [
        'Hasta 6 páginas con diseño a medida',
        'Galería de trabajos y opiniones',
        'Blog o sección de noticias editable',
        'SEO local y Google Business',
        '3 meses de mantenimiento incluidos',
      ],
      price: '1.150 €',
      priceNote: 'Pago único · lista en 3–4 semanas',
      level: 66,
      featured: true,
    },
    {
      icon: 'cart',
      title: 'Paquete Tienda',
      text: 'Todo lo del Profesional más una tienda online preparada para vender desde el primer día.',
      features: [
        'Catálogo de hasta 50 productos',
        'Pagos con tarjeta, Bizum y PayPal',
        'Gestión de envíos, stock y pedidos',
        'Textos legales y política de cookies',
        '6 meses de mantenimiento incluidos',
      ],
      price: '1.750 €',
      priceNote: 'Pago único · lista en 5–6 semanas',
      level: 100,
    },
  ];

  readonly steps: Step[] = [
    {
      icon: 'chat',
      title: 'Paso 1 · Escuchamos',
      text: 'Una llamada o un café de 30 minutos, sin compromiso. Nos cuentas tu negocio, a quién te diriges y qué quieres conseguir. En 48 horas recibes un presupuesto cerrado, sin sorpresas.',
      time: 'Día 1',
    },
    {
      icon: 'pencil',
      title: 'Paso 2 · Diseñamos',
      text: 'Dibujamos la estructura y preparamos un prototipo que puedes ver y tocar en tu móvil. Lo ajustamos contigo hasta que encaja con tu marca, antes de escribir una sola línea de código.',
      time: 'Semana 1–2',
    },
    {
      icon: 'code',
      title: 'Paso 3 · Desarrollamos',
      text: 'Programamos la web, cargamos tus contenidos y la probamos en móviles, tablets y ordenadores. Te damos un enlace privado para que sigas el avance en todo momento.',
      time: 'Semana 2–4',
    },
    {
      icon: 'rocket',
      title: 'Paso 4 · Lanzamos',
      text: 'Publicamos la web en tu dominio, la damos de alta en Google y te enseñamos a manejarla. Después seguimos a tu lado con soporte y mantenimiento para que no se quede atrás.',
      time: 'Entrega',
    },
  ];

  readonly works: Work[] = [
    {
      name: 'Jhon Quality Delivery',
      sector: 'Transporte y mudanzas · Mallorca',
      kind: 'Web corporativa',
      cover: 'trabajos/jhon-1.webp',
      summary:
        'Web de una empresa de transporte y mudanzas en Mallorca, que diseñamos y mantenemos. Catálogo de servicios, secciones por temporada para los picos de demanda y una calculadora de presupuestos por zonas que el cliente usa antes de contratar. Resultado: un 37 % más de captación de clientes, medido con Google Analytics.',
      tags: ['WordPress', 'Bricks', 'Calculadora de presupuestos', 'Google Analytics'],
      slides: [
        { src: 'trabajos/jhon-1.webp', device: 'desktop', caption: 'Portada' },
        { src: 'trabajos/jhon-2.webp', device: 'desktop', caption: 'Catálogo de servicios' },
        { src: 'trabajos/jhon-3.webp', device: 'desktop', caption: 'Mudanzas y garantías' },
        { src: 'trabajos/jhon-4.webp', device: 'desktop', caption: 'Presupuesto y calculadora por zonas' },
      ],
    },
    {
      name: 'Mi Semana',
      sector: 'Comidas, recetas y lista de la compra',
      kind: 'App para Android e iPhone',
      cover: 'trabajos/misemana-portada.webp',
      summary:
        'App que planifica las comidas de la semana, guarda recetas y prepara la lista de la compra sin duplicar productos. Funciona sin conexión y los datos se quedan solo en el teléfono: sin cuentas ni servidores. Permite compartir recetas entre móviles por QR y personalizarla con 10 paletas y 4 tipografías.',
      tags: ['Ionic', 'Angular', 'Capacitor', 'SQLite'],
      slides: [
        { src: 'trabajos/misemana-1.webp', device: 'mobile', caption: 'Planificador semanal' },
        { src: 'trabajos/misemana-2.webp', device: 'mobile', caption: 'Recetas' },
        { src: 'trabajos/misemana-3.webp', device: 'mobile', caption: 'Lista de la compra' },
        { src: 'trabajos/misemana-4.webp', device: 'mobile', caption: 'Ajustes y temas' },
      ],
    },
    {
      name: 'GameVault',
      sector: 'Biblioteca de videojuegos',
      kind: 'App de escritorio y móvil',
      cover: 'trabajos/gamevault-1.webp',
      summary:
        'App para llevar el control de una colección de juegos: qué tienes y dónde, a qué juegas y qué has terminado. Bibliotecas por plataforma, ficha de cada juego con su soporte en 3D e historial de partidas, y transferencia entre PC y móvil escaneando un QR. Estética tipo collage con tres colores a elegir. Capturas del prototipo, con juegos de ejemplo.',
      tags: ['Tauri', 'React', 'TypeScript', 'SQLite'],
      slides: [
        { src: 'trabajos/gamevault-1.webp', device: 'desktop', caption: 'Biblioteca por plataforma' },
        { src: 'trabajos/gamevault-2.webp', device: 'desktop', caption: 'Juegos en curso' },
        { src: 'trabajos/gamevault-3.webp', device: 'desktop', caption: 'Ficha del juego' },
        { src: 'trabajos/gamevault-4.webp', device: 'desktop', caption: 'Cambio de biblioteca' },
        { src: 'trabajos/gamevault-5.webp', device: 'desktop', caption: 'Transferencia por QR' },
      ],
    },
  ];

  readonly testimonials: Testimonial[] = [
    {
      company: 'ARMAKITCHEN, S.L.',
      icon: 'kitchen',
      author: 'Antonio José Ruiz Canales',
      role: 'Administrador',
      quote:
        'Tuvo un papel central en el desarrollo del software de gestión y producción de la empresa, hoy en funcionamiento: sus dos aplicaciones ERP se utilizan en la fábrica y varios clientes trabajan ya con ellas. Ha destacado especialmente en el diseño de interfaces, con un gran cuidado por la usabilidad y la coherencia visual.',
      source: 'Carta de recomendación · Murcia, noviembre de 2026',
    },
    {
      company: 'CARTIF · Centro Tecnológico',
      icon: 'flask',
      author: 'José Antonio Muñoz',
      role: 'Responsable del Departamento de Informática',
      quote:
        'Desarrolló una solución plenamente funcional que fue presentada al equipo técnico de CARTIF, obteniendo una valoración muy positiva por la calidad del resultado, el nivel técnico demostrado y la madurez profesional. Destacó por trabajar con autonomía y resolver los retos técnicos con responsabilidad y criterio.',
      source: 'Carta de recomendación · Boecillo (Valladolid), junio de 2026',
    },
    {
      company: 'JDs Puertas y Ventanas',
      icon: 'window',
      author: 'Dirección',
      role: 'Carpintería de aluminio y PVC',
      quote:
        'Antes todo nos llegaba por teléfono y perdíamos mucho tiempo dando medidas y precios. Ahora el cliente ve los modelos, nos manda las medidas desde la web y le contestamos con el presupuesto hecho. Nos explicaron cada paso y cumplieron los plazos que nos dieron.',
      source: 'Cliente · Web corporativa',
    },
    {
      company: 'Jhon Quality Delivery',
      icon: 'truck',
      author: 'Gerencia',
      role: 'Mensajería y reparto urbano',
      quote:
        'Necesitábamos algo rápido y que funcionara bien en el móvil, porque nuestros clientes piden desde la calle. La calculadora de tarifas nos ha quitado muchas llamadas y las empresas se dan de alta solas. Trato cercano, respuestas rápidas y cero complicaciones.',
      source: 'Cliente · Landing page',
    },
  ];
}
