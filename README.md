# Mezquita Hamza

Sitio web estático de Mezquita Hamza, Barcelona. La Home presenta la identidad visual de la comunidad, su propuesta institucional y el estado de la campaña de recaudación.

## Estado actual

La rama actual contiene la Home, el refinamiento F04 del Design System, UX/UI y fundraising, y las páginas institucionales iniciales de F05.

Incluye:

- Astro 7 con generación estática.
- TypeScript en modo estricto.
- Tailwind CSS 4 mediante Vite.
- Tipografías locales Manrope Variable y Playfair Display Variable.
- Componentes Astro reutilizables para layout, navegación, Hero, PageHeader, patrón geométrico, fundraising y botones.
- Optimización de imágenes locales a WebP durante el build.
- Navegación móvil accesible con `aria-expanded`, `aria-hidden`, `inert`, cierre con Escape y restauración del foco.
- Tests unitarios para el cálculo actual de fundraising.

El blog, los pagos, SEO avanzado y privacidad pertenecen a fases posteriores. Las páginas de horarios, actividades, contacto y donaciones están creadas como páginas informativas estáticas, sin servicios externos ni datos todavía no validados.

## Requisitos

- Node.js `>=22.23.4`.
- npm compatible con la versión de Node utilizada.

## Comandos

Ejecutar desde la raíz del proyecto:

```bash
npm install
npm run dev
npm run test
npm run check
npm run build
npm run preview
```

Para iniciar el servidor Astro en segundo plano, según las convenciones del proyecto:

```bash
./node_modules/.bin/astro dev --background
```

El servidor en segundo plano se gestiona con:

```bash
./node_modules/.bin/astro dev status
./node_modules/.bin/astro dev logs
./node_modules/.bin/astro dev stop
```

## Estructura

```text
src/
├── assets/
│   ├── images/
│   └── patterns/
├── components/
│   ├── layout/
│   ├── sections/
│   └── ui/
├── data/
├── layouts/
├── pages/
├── styles/
└── utils/
```

Las rutas estáticas disponibles actualmente son:

- `/` — Home.
- `/nosotros` — Historia y compromiso de la comunidad.
- `/horarios` — Página preparada para horarios oficiales.
- `/actividades` — Página preparada para actividades validadas.
- `/contacto` — Página preparada para canales de contacto oficiales.
- `/donaciones` — Información de campaña, sin procesamiento de pagos.

El blog no está implementado todavía, aunque la navegación conserva su enlace para una fase posterior.

## Design System

Los tokens principales están definidos en `src/styles/global.css` mediante `@theme`:

- Verde institucional: `primary`, `primary-dark`, `primary-light`.
- Dorado de marca: `accent`, `accent-dark`, `accent-light`.
- Neutros: `background`, `surface`, `foreground`, `muted` y `border`.
- Tipografías: `font-sans` y `font-display`.

Los componentes utilizan clases Tailwind y mantienen variantes tipadas para botones (`primary`, `secondary`, `accent`, `ghost`) y tamaños (`sm`, `md`, `lg`).

## Accesibilidad

La implementación actual incluye estructura semántica, textos alternativos, estados ARIA de navegación, foco visible, objetivos táctiles mínimos y una barra de progreso con nombre accesible y valores ARIA.

También se aplica una política global para `prefers-reduced-motion`, reduciendo las transiciones y animaciones cuando el usuario lo solicita.

La validación completa WCAG 2.2 AA requiere además pruebas manuales con teclado, lectores de pantalla y navegadores reales.

## Testing y calidad

Antes de abrir una revisión o integrar cambios, ejecutar:

```bash
npm run test
npm run check
npm run build
```

No se deben modificar los datos de fundraising ni su función de cálculo sin actualizar previamente la estrategia de pruebas y obtener autorización del propietario del proyecto.

## Alcance futuro

Quedan fuera del estado actual el blog con Content Collections, Stripe, Santander, MAWAQIT, el formulario de contacto funcional, SEO avanzado, privacidad y lanzamiento.

Estas funcionalidades deben implementarse en fases independientes, manteniendo el Design System y los contratos de accesibilidad existentes.
