# 📸 Guía para Cambiar Imágenes

## Opción 1: Usar URLs Externas (Actual)

Simplemente cambia las URLs en el archivo `data.ts`:

```typescript
export const heroSection = {
  image: 'https://tu-url-aqui.com/imagen.jpg',
  // ...
}
```

**Ventajas:**
- No ocupa espacio en tu proyecto
- Fácil de cambiar sin subir archivos

**Desventajas:**
- Dependes de que la URL esté disponible
- Puede ser más lento

---

## Opción 2: Usar Imágenes Locales (Recomendado)

### Paso 1: Crear la estructura de carpetas

Crea estas carpetas en tu proyecto:

```
public/
  images/
    hero/
      hero-background.jpg    (1024x1536 para el fondo)
      hero-portrait.jpg      (1024x1536 para la imagen vertical)
    about/
      about-me.jpg           (800x800 o similar)
    projects/
      proyecto-1.jpg
      proyecto-2.jpg
      proyecto-3.jpg
      ...
```

### Paso 2: Colocar tus imágenes

1. Coloca tus imágenes en las carpetas correspondientes
2. Nombra los archivos de forma descriptiva
3. Formatos recomendados: JPG, PNG, WebP

### Paso 3: Actualizar `data.ts`

Cambia las URLs por rutas locales:

```typescript
export const heroSection = {
  // Antes (URL externa):
  // image: 'https://images.unsplash.com/...',
  
  // Ahora (imagen local):
  image: '/images/hero/hero-background.jpg',
  // ...
}

export const aboutMe = {
  image: '/images/about/about-me.jpg',
  // ...
}

export const projects: Project[] = [
  {
    id: '1',
    image: '/images/projects/proyecto-1.jpg',
    // ...
  },
  // ...
]
```

### Paso 4: Optimizar imágenes (Opcional pero recomendado)

Para mejor rendimiento, optimiza tus imágenes:

- **Tamaños recomendados:**
  - Hero background: 1024x1536px (vertical)
  - Hero portrait: 1024x1536px (vertical)
  - About me: 800x800px (cuadrada)
  - Proyectos: 1200x800px (horizontal) o 800x1200px (vertical)

- **Herramientas de optimización:**
  - [TinyPNG](https://tinypng.com/) - Comprime imágenes
  - [Squoosh](https://squoosh.app/) - Optimiza y convierte formatos
  - [ImageOptim](https://imageoptim.com/) - Para Mac

---

## 📋 Resumen de Imágenes Necesarias

### Imágenes del Hero (Página Principal):
1. **`hero-background.jpg`** (1024x1536) - Imagen de fondo del Hero
2. **`hero-portrait.jpg`** (1024x1536) - Imagen vertical del arquitecto (lado izquierdo)

### Imágenes de Secciones:
3. **`about-me.jpg`** (800x800) - Foto personal en "Sobre Mí"

### Imágenes de Proyectos:
4. **`proyecto-1.jpg`** - Primer proyecto destacado
5. **`proyecto-2.jpg`** - Segundo proyecto destacado
6. **`proyecto-3.jpg`** hasta **`proyecto-6.jpg`** - Resto de proyectos

---

## ⚡ Notas Importantes

- Las imágenes en `public/` son accesibles directamente desde `/images/...`
- Next.js optimiza automáticamente las imágenes con el componente `<Image>`
- Usa formatos WebP cuando sea posible para mejor compresión
- Mantén los archivos bajo 500KB cada uno para mejor rendimiento
