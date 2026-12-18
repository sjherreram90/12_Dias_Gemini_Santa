# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva donde las personas pueden escribir una carta navideña dirigida a Santa Claus, enviarla al Polo Norte y recibir de inmediato una respuesta personalizada en formato de postal navideña, además de consultar las cartas enviadas recientemente.

Está diseñada como una base moderna, responsiva y lista para contenedorizarse y desplegarse en **Google Cloud Run**, preparada para evolucionar hacia respuestas generadas con IA y persistencia en base de datos.

---

## 2. Stack técnico

- **Framework**: Next.js 15 (App Router, `output: "standalone"`)
- **Lenguaje**: TypeScript 5 (modo estricto)
- **Interfaz y estilos**: React 19 + Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Tipografía**: `Fraunces` y `Plus Jakarta Sans` mediante `next/font/google`
- **Estética**: Paleta navideña cálida de alto contraste inspirada en BTS (*Borahae*: púrpura real, lavanda cálido y acentos dorados festivos)
- **Backend / API**: Route Handlers de Next.js (`src/app/api/carta/route.ts`)
- **Contenedor / Despliegue**: Docker multi-etapa (`node:20-alpine`), configurado para escuchar en `0.0.0.0:8080` en **Google Cloud Run**

---

## 3. Funcionalidades

### Formulario de carta
- Panel izquierdo implementado en `src/components/FormularioCarta.tsx`.
- Campos controlados con validación en cliente y servidor:
  - **Tu nombre** (requerido, hasta 80 caracteres).
  - **Tu ciudad** (requerido, hasta 80 caracteres).
  - **Tu carta para Santa** (requerido, límite estricto de 500 caracteres con contador en vivo).
- **Chips de sugerencias rápidas**: botones que rellenan la carta con ideas navideñas predefinidas respetando el límite de 500 caracteres.
- Botón **"Enviar carta al Polo Norte"** con estado deshabilitado durante el envío y manejo de mensajes de error en línea.

### Postal de Santa
- Pestaña **"Postal de Santa"** dentro del buzón en `src/components/BuzonPostal.tsx`.
- Muestra el estado de carga **"Los elfos están entregando tu carta..."** mientras `POST /api/carta` procesa el envío.
- Despliega la respuesta en formato de postal navideña clásica con borde postal *Borahae*, estampilla del Polo Norte, fecha y ciudad de destino, respuesta generada por `generarRespuesta({ nombre, ciudad, carta })` y un extracto de la carta enviada.

### Cartas recientes
- Pestaña **"Cartas recientes"** en `src/components/BuzonPostal.tsx` con indicador de cantidad total.
- Carga la lista desde `GET /api/carta` al iniciar la aplicación y se actualiza automáticamente al enviar una nueva carta.
- Permite hacer clic en **"Ver postal"** sobre cualquier entrada reciente para visualizar su respuesta completa en la pestaña **"Postal de Santa"**.

### Ambientación visual (nieve sutil)
- Componente `src/components/NieveSutil.tsx` superpuesto en el fondo (`fixed inset-0 z-0 pointer-events-none`) detrás del contenido principal (`relative z-10`).
- Combina copos (`❄`) y partículas lavanda sobre una animación CSS pura (`@keyframes caida-nieve` en `src/app/globals.css`) usando únicamente `transform: translate3d(...)` y `opacity`.
- Optimizado para móvil (8 elementos visibles en pantallas pequeñas y 15 en escritorio) y respetuoso con `prefers-reduced-motion: reduce` (muestra los copos de forma estática sin animación).

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── .dockerignore                  # Excluye node_modules, .next, .git, .env*, etc.
├── .gcloudignore                  # Excluye node_modules, .next, .git, .env*, etc.
├── .gitignore                     # Reglas estándar de Next.js + .env*
├── Dockerfile                     # Build multi-etapa para Cloud Run (0.0.0.0:8080)
├── SPEC.md                        # Especificación técnica del proyecto
├── eslint.config.mjs              # Configuración de ESLint para Next.js + TypeScript
├── next.config.ts                 # Configuración de Next.js con output: "standalone"
├── package.json                   # Dependencias y scripts (dev, build, start, lint)
├── postcss.config.mjs             # Plugin @tailwindcss/postcss para Tailwind v4
├── tsconfig.json                  # Configuración de TypeScript con alias @/*
├── public/
│   └── .gitkeep                   # Asegura la existencia de public/ en el build Docker
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts       # Endpoints GET y POST /api/carta
    │   ├── globals.css            # Variables de color, .borde-postal-borahae y @keyframes caida-nieve
    │   ├── layout.tsx             # Fuentes Google Fonts, metadatos y fondo base
    │   └── page.tsx               # Vista principal en dos paneles
    ├── components/
    │   ├── BuzonPostal.tsx        # Buzón con pestañas "Postal de Santa" y "Cartas recientes"
    │   ├── FormularioCarta.tsx    # Formulario, chips rápidos y contador de caracteres
    │   └── NieveSutil.tsx          # Animación sutil de nieve en fondo (optimizada para móvil)
    └── lib/
        ├── santa.ts               # Tipos, límites y generarRespuesta({ nombre, ciudad, carta })
        └── store.ts               # Almacén en memoria del servidor (máximo 50 cartas)
```

---

## 5. Cómo correr en local

### Requisitos previos
- Node.js 20 o superior y `npm`.

### Pasos
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Ejecutar en modo desarrollo:
   ```bash
   npm run dev
   ```
   Abrir `http://localhost:3000` en el navegador.

3. Verificar calidad de código y compilación de producción:
   ```bash
   npm run lint
   npm run build
   ```

4. Probar localmente el artefacto `standalone` (igual que en Cloud Run, en el puerto `8080`):
   - En PowerShell:
     ```powershell
     $env:PORT = "8080"
     $env:HOSTNAME = "0.0.0.0"
     node .next\standalone\server.js
     ```
   - En bash:
     ```bash
     PORT=8080 HOSTNAME=0.0.0.0 node .next/standalone/server.js
     ```
   *(Nota: para servir archivos estáticos al ejecutar `server.js` fuera de Docker, Next.js requiere copiar `.next/static` dentro de `.next/standalone/.next/static` y `public` dentro de `.next/standalone/public`, tal como hace el `Dockerfile`.)*

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `Dockerfile`, `.dockerignore`, `.gcloudignore` y `output: "standalone"` listos para compilar y desplegar directamente desde el código fuente usando Cloud Build y Google Cloud Run.

1. Asegúrate de tener seleccionado un proyecto con **facturación (billing) habilitada** y las APIs necesarias (`run.googleapis.com`, `cloudbuild.googleapis.com` y `artifactregistry.googleapis.com`):
   ```bash
   gcloud config set project TU_PROJECT_ID
   ```
   *(Nota: `gcloud run deploy --source .` requiere Artifact Registry y Cloud Build, por lo que fallará con `PERMISSION_DENIED` si el proyecto no tiene una cuenta de facturación activa.)*
2. Despliega el servicio desde la raíz del proyecto:
   ```bash
   gcloud run deploy correspondencia-santa --source . --region us-central1 --allow-unauthenticated
   ```
   - Cloud Build utilizará el `Dockerfile` multi-etapa.
   - El contenedor expone el puerto `8080` y escucha en `0.0.0.0`.
   - Al finalizar, `gcloud` devolverá la URL pública HTTPS del servicio.

---

## 7. Decisiones tomadas

1. **Respuestas prediseñadas sin IA en esta etapa**: la lógica vive aislada en `generarRespuesta({ nombre, ciudad, carta })` dentro de `src/lib/santa.ts`. Selecciona entre 4 plantillas festivas en español que personalizan el saludo con nombre y ciudad, adaptan un guiño según el contenido y mencionan a los elfos, a Rodolfo y al trineo. Esto mantiene la aplicación funcional sin claves de API ni costos externos.
2. **Almacenamiento en memoria del servidor**: `src/lib/store.ts` guarda las cartas en un arreglo en `globalThis` acotado a un máximo de 50 entradas recientes (`MAX_CARTAS_EN_MEMORIA = 50`). Es simple y suficiente para pruebas locales y demos iniciales, asumiendo que los datos se reinician cuando la instancia del servidor se detiene o escala.
3. **`output: "standalone"` en Next.js**: reduce significativamente el tamaño de la imagen Docker final y acelera el arranque en frío (*cold start*) en Cloud Run.
4. **Separación de componentes UI**: el formulario y el buzón se separaron en `FormularioCarta.tsx` y `BuzonPostal.tsx` para mantener `src/app/page.tsx` limpio y fácil de mantener.
5. **Paleta *Borahae* de alto contraste**: combinación de púrpura BTS, lavanda suave, dorado navideño y tinta ciruela oscuro (`#1e1035`) para unir la temática navideña solicitada con legibilidad en móvil y escritorio.
6. **Nieve en CSS puro acelerada por GPU**: en lugar de usar `<canvas>` o bucles JS con `requestAnimationFrame`, `NieveSutil.tsx` utiliza pocos nodos deterministas animados solo con `transform: translate3d` y `opacity`, reduciendo la cantidad en móvil y evitando problemas de hidratación y rendimiento.

---

## 8. Pendientes

- **Conectar un modelo de IA para las respuestas de Santa**: reemplazar el cuerpo de `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` por una llamada asíncrona a un LLM (por ejemplo, Gemini API) y ajustar `POST /api/carta` para esperarla con `await`, manteniendo control de *prompt*, tono seguro y *fallback* a las plantillas en caso de error.
- **Persistencia permanente de cartas**: reemplazar el almacén en memoria en `src/lib/store.ts` por una base de datos gestionada en Google Cloud (por ejemplo, **Cloud Firestore** o **Cloud SQL**) para conservar las cartas entre reinicios y múltiples réplicas de Cloud Run.
- **Pruebas automatizadas e integración continua**: añadir pruebas unitarias para `generarRespuesta` y la validación de `/api/carta`, así como pruebas end-to-end del flujo del formulario y buzón.
- **Moderación y control de abuso (si se abre al público)**: agregar validación de tasa (*rate limiting*) o filtros de contenido antes de guardar o enviar texto a un modelo de IA.
