
# 🦐 Mariscos Mario's — Menú Digital

Aplicación web **Mobile-First** diseñada para el menú digital de **Mariscos Mario's**, pensada para clientes que escanean el código QR en mesa o acceden desde redes sociales. Construida para cargar al instante en datos móviles y actualizarse en segundos editando archivos de configuración TypeScript.

## ✨ Características principales

- **Diseño 100% Mobile-First:** Navegación fija por categorías con *scroll-spy* automático, hojas editoriales por sección y botones táctiles de mínimo `44px`.
- **Resiliente a datos incompletos:** El único campo obligatorio por platillo es su `name`. Si faltan precios, fotos, CLABE, mapa o Facebook, la interfaz los oculta automáticamente sin mostrar `$0`, `$NaN` ni espacios vacíos.
- **Galería interactiva por variantes:** Soporte para fotografía general y fotografías por preparación (`.webp`, `.png` o `.jpg`) dentro de un *Bottom Sheet* sin saturar la vista principal.
- **Utilidades de un toque:**
  - Indicador dinámico de horario (*Abierto ahora* / próxima apertura).
  - Botón para llamar (`tel:`) y copiar el teléfono al portapapeles.
  - *Bottom Sheet* con datos bancarios y copiado de CLABE sin espacios (con *fallback* para navegadores embebidos).
  - Mapa interactivo de Google Maps (`<iframe>` con `loading="lazy"`, sin API Key) y botón directo de navegación.
- **Ultra ligero y estático (SSG):** Angular moderno en modo **Zoneless**, *Standalone Components*, Signals y prerendering estático listo para Vercel.

## 🛠️ Stack técnico

- **Framework:** Angular (Standalone, Signals, `linkedSignal`, Zoneless, Prerendering SSG).
- **Estilos:** Tailwind CSS v4.
- **Lenguaje:** TypeScript estricto.
- **Despliegue:** Vercel (CD automático desde `main`).

## 📁 Estructura del proyecto

```text
public/
  images/
    dishes/                 # Fotografías de platillos y variantes (.webp / .png / .jpg)
src/
  app/
    models/
      menu.models.ts        # Contratos TypeScript de platillos y negocio
    data/
      business.config.ts    # Horario, teléfono, CLABE, Google Maps y Facebook
      menu.data.ts          # Catálogo completo de secciones, platillos y precios
    services/               # Portapapeles seguro y estado de horario en vivo
    utils/                  # Formateo seguro de precios y CLABE
    components/             # Header, navegación sticky, tarjetas, sheets y contacto
```

## 🚀 Desarrollo local

### Instalar dependencias

```bash
npm install
```

### Levantar servidor local accesible desde el celular en la misma red Wi-Fi

```bash
ng serve --host 0.0.0.0
```

### Validar tipos y generar compilación estática de producción

```bash
npx tsc --noEmit
npm run build
```

## ✏️ Guía rápida de mantenimiento

Cada cambio que subas a la rama `main` dispara automáticamente un nuevo despliegue en Vercel (toma aproximadamente **30–60 segundos**).

### 1. Actualizar precios, platillos o descripciones

Edita `src/app/data/menu.data.ts`:

- **Agregar o cambiar precio:** reemplaza `price: null` por el monto numérico (ej. `price: 135`).
- **Ocultar un platillo temporalmente:** agrega `available: false` al platillo o a una variante específica.

### 2. Agregar fotografías de platillos o variantes

1. Guarda la imagen en `public/images/dishes/` (recomendado `.webp` menor a 150 KB para carga rápida en 4G; también soporta `.png` y `.jpg`).
2. Agrega la ruta en `image` del platillo o dentro de su variante en `src/app/data/menu.data.ts`:

```typescript
image: 'images/dishes/filete-gratinado.webp'
```

### 3. Actualizar teléfono, CLABE, Google Maps o Facebook

Edita `src/app/data/business.config.ts`:

- **Google Maps embebido:** abre la ubicación en Google Maps → *Compartir* → *Insertar un mapa* → copia únicamente la URL dentro de `src="..."` y pégala en `mapsEmbedUrl`.
- **CLABE:** escríbela en `transferInfo.clabe` (con o sin espacios; la app los limpia automáticamente al copiar).
