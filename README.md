# Portafolio de Arquitectura

Portafolio web moderno y minimalista para arquitectura, construido con Next.js 14, Tailwind CSS y diseño Dark Mode.

## 🚀 Características

- **Diseño Minimalista**: Estilo brutalista refinado con paleta de colores oscura
- **Totalmente Responsive**: Optimizado para móviles, tablets y escritorio
- **Next.js 14**: Utilizando App Router para mejor rendimiento
- **Tailwind CSS**: Estilos modernos y mantenibles
- **TypeScript**: Código type-safe
- **Lucide React**: Iconos modernos y ligeros

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 🌐 Despliegue en Vercel

1. Conecta tu repositorio a Vercel
2. Vercel detectará automáticamente Next.js
3. El despliegue se realizará automáticamente

O usando Vercel CLI:

```bash
npm i -g vercel
vercel
```

## 📁 Estructura del Proyecto

```
├── app/
│   ├── blog/
│   ├── contactanos/
│   ├── proyectos/
│   ├── quienes-somos/
│   ├── servicios/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Button.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   └── ProjectCard.tsx
├── data.ts
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🎨 Personalización

Los datos del sitio se pueden editar en `data.ts`:
- Información personal
- Proyectos
- Servicios
- Enlaces sociales
- Contenido del blog

## 📝 Licencia

MIT
