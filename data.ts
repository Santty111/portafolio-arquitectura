export interface Project {
  id: string
  title: string
  description: string
  image: string
  images?: string[]
  category?: string
}

export interface SocialLink {
  name: string
  url: string
  icon: string
}

export const navigationLinks = [
  { name: 'Inicio', href: '/' },
  { name: 'Proyectos', href: '/proyectos' },
  { name: 'Servicios', href: '/servicios' },
  { name: 'Quiénes Somos', href: '/quienes-somos' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contáctanos', href: '/contactanos' },
]

export const socialLinks: SocialLink[] = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/paul_withlake/',
    icon: 'Instagram',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/paulandres.conlagoandrade',
    icon: 'Facebook',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/paul-conlago-35bb59336/',
    icon: 'Linkedin',
  },
]

// ============================================
// IMÁGENES - OPCIÓN 1: URLs EXTERNAS
// ============================================
// Puedes usar URLs de Unsplash, tu propio servidor, o cualquier CDN
// Ejemplo: 'https://images.unsplash.com/photo-xxx'

// ============================================
// IMÁGENES - OPCIÓN 2: IMÁGENES LOCALES
// ============================================
// 1. Coloca tus imágenes en la carpeta: public/images/
// 2. Usa rutas como: '/images/hero.jpg', '/images/proyecto1.jpg', etc.
// 3. Las imágenes deben estar en formato: JPG, PNG, WebP
// 
// Estructura recomendada:
// public/
//   images/
//     hero/
//       hero-background.jpg (1024x1536 para el fondo)
//       hero-portrait.jpg (1024x1536 para la imagen vertical)
//     about/
//       about-me.jpg (800x800 o similar)
//     projects/
//       proyecto-1.jpg
//       proyecto-2.jpg
//       ...

export const heroSection = {
  // Imagen de Fondo del Hero (fondo completo)
  backgroundImage: '/images/hero/image2.jpeg',
  // O usar imagen local:
  // backgroundImage: '/images/hero/hero-background.jpg',
  
  // Imagen Vertical del Arquitecto (lado izquierdo con descripción)
  portraitImage: '/images/hero/image1.png',
  
  title: 'Arquitectura & Diseño',
  description: `Diseño espacios que cuentan historias, conectan personas y le dan sentido al lugar donde ocurren. Para mí, la arquitectura no es solo construir, sino interpretar el contexto, entender a quienes lo habitan y transformar ideas en experiencias que se viven todos los días.
  Este portafolio reúne proyectos donde exploro la relación entre espacio, emoción y función, buscando siempre un equilibrio entre concepto, técnica y sensibilidad. Cada propuesta nace del análisis, pero toma forma pensando en las personas y en cómo la arquitectura puede influir de manera positiva en su vida cotidiana`,
}

export const aboutMe = {
  title: 'Sobre Mí',
  // OPCIÓN 1: URL Externa
  image: '/images/hero/image3.jpeg',
  
  // OPCIÓN 2: Imagen Local (descomenta y usa tu imagen)
  // image: '/images/about/about-me.jpg',
  
  description: `Soy un arquitecto apasionado por el diseño minimalista y la funcionalidad. 
    Con más de 10 años de experiencia en proyectos residenciales y comerciales, 
    me especializo en crear espacios que fusionan estética contemporánea con sostenibilidad. 
    Mi enfoque se centra en la simplicidad, la luz natural y el uso inteligente de materiales 
    para crear ambientes que inspiran y transforman la forma en que vivimos.`,
}

export const featuredProject: Project = {
  id: 'featured-1',
  title: 'Casa Minimalista en la Costa',
  description: 'Una residencia moderna que integra arquitectura contemporánea con el entorno natural costero. Diseñada para maximizar las vistas al océano mientras mantiene privacidad y eficiencia energética.',
  // OPCIÓN 1: URL Externa
  image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop',
  // OPCIÓN 2: Imagen Local
  // image: '/images/projects/proyecto-destacado.jpg',
  category: 'Residencial',
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Jardines de fuego',
    description: '“El Jardín de Fuegos” surge como una propuesta arquitectónica que busca devolverle vida y significado a la intersección de la Av. 10 de Agosto, un sector que, a pesar de su potencial, actualmente se encuentra apagado y carente de actividad. Este proyecto se integra de manera armónica con una escuela de gastronomía, un restaurante y una cafetería, generando un polo de atracción que no solo impulsa la formación culinaria, sino que también fortalece la interacción social y dinamiza la economía del sector.',
    image: '/images/hero/image4.jpeg',
    images: [
      '/images/hero/image4.jpeg',
      '/images/hero/BORRAR PA-01.png',
      '/images/hero/image5.jpeg',
      '/images/hero/BORRAR PA-02.png',
      '/images/hero/image6.jpeg',
      '/images/hero/image7.jpeg',
      
      // Añade más: '/images/projects/jardines-2.jpg',
    ],
    category: 'Comercial',
  },
  {
    id: '2',
    title: 'Villa Contemporánea',
    description: 'Residencia unifamiliar con grandes ventanales, integración paisajística y diseño minimalista.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
    ],
    category: 'Residencial',
  },
  {
    id: '3',
    title: 'Centro Cultural Urbano',
    description: 'Espacio público multifuncional que combina galería, auditorio y áreas de recreación.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop'],
    category: 'Cultural',
  },
  {
    id: '4',
    title: 'Complejo Residencial Moderno',
    description: 'Desarrollo de viviendas con arquitectura contemporánea y espacios comunes diseñados.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop'],
    category: 'Residencial',
  },
  {
    id: '5',
    title: 'Hotel Boutique Minimalista',
    description: 'Hotel de diseño con enfoque en la experiencia del huésped y estética minimalista.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop'],
    category: 'Hospitalidad',
  },
  {
    id: '6',
    title: 'Museo de Arte Contemporáneo',
    description: 'Edificio cultural con espacios flexibles para exposiciones y eventos artísticos.',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&h=600&fit=crop',
    images: ['https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&h=600&fit=crop'],
    category: 'Cultural',
  },
]

export const services = [
  {
    title: 'Diseño Arquitectónico',
    description: 'Proyectos residenciales y comerciales desde la conceptualización hasta la ejecución.',
  },
  {
    title: 'Consultoría',
    description: 'Asesoría especializada en diseño sostenible, eficiencia energética y normativas.',
  },
  {
    title: 'Remodelación',
    description: 'Transformación de espacios existentes con enfoque minimalista y funcional.',
  },
  {
    title: 'Supervisión de Obra',
    description: 'Acompañamiento profesional durante la construcción para garantizar calidad.',
  },
]

export const teamInfo = {
  title: 'Quiénes Somos',
  description: `Somos un estudio de arquitectura especializado en diseño minimalista y sostenible. 
    Nuestro equipo combina experiencia técnica con visión creativa para crear espacios únicos 
    que responden a las necesidades de nuestros clientes mientras respetan el medio ambiente.`,
  values: [
    'Innovación en diseño',
    'Sostenibilidad',
    'Calidad y precisión',
    'Compromiso con el cliente',
  ],
}

export const blogPosts = [
  {
    id: '1',
    title: 'El Minimalismo en la Arquitectura Moderna',
    excerpt: 'Explorando cómo el minimalismo transforma los espacios contemporáneos.',
    date: '2024-03-15',
  },
  {
    id: '2',
    title: 'Sostenibilidad y Diseño: Un Equilibrio Necesario',
    excerpt: 'Cómo integrar prácticas sostenibles sin comprometer la estética.',
    date: '2024-03-10',
  },
  {
    id: '3',
    title: 'Tendencias Arquitectónicas 2024',
    excerpt: 'Las tendencias que están definiendo la arquitectura este año.',
    date: '2024-03-05',
  },
]
