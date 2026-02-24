# R8maxx — Portfolio

Portfolio personal de César Rozas Jiménez (R8maxx), Fullstack Senior Developer. Sitio estático construido con Astro y animado con GSAP.

## Preview

Tema oscuro minimalista con acento dorado (#c9a227), tipografía monoespaciada (JetBrains Mono) y sans-serif (Outfit), overlay de grano y animaciones de scroll.

## Tech Stack

- **[Astro](https://astro.build/)** v5 — Framework de sitios estáticos
- **[GSAP](https://gsap.com/)** v3 — Animaciones (scroll reveals, typewriter, parallax en cards)
- **[pnpm](https://pnpm.io/)** — Gestor de paquetes
- **Google Fonts** — JetBrains Mono + Outfit

## Estructura del proyecto

```
src/
├── layouts/
│   └── Layout.astro            # Layout base (head, fonts, global CSS)
├── styles/
│   └── global.css              # Variables CSS, reset, estilos compartidos
├── components/
│   ├── Nav.astro               # Navegación fija con backdrop blur
│   ├── Hero.astro              # Sección principal con typewriter y glow
│   ├── About.astro             # Bio + terminal interactiva
│   ├── Stack.astro             # Stack tecnológico por categorías
│   ├── Projects.astro          # Grid de proyectos con parallax hover
│   ├── Experience.astro        # Timeline de experiencia profesional
│   ├── Contact.astro           # Links de contacto (GitHub, LinkedIn, Email)
│   └── Footer.astro            # Pie de página
├── scripts/
│   └── animations.ts           # Lógica GSAP (scroll reveals, typewriter, nav hide/show, card parallax)
└── pages/
    └── index.astro             # Página principal que ensambla los componentes
```

## Requisitos

- Node.js >= 18.20.8
- pnpm (o `npx pnpm`)

## Desarrollo

```bash
# Instalar dependencias
pnpm install

# Servidor de desarrollo
pnpm dev

# Build de producción
pnpm build

# Preview del build
pnpm preview
```

## Animaciones

Todas las animaciones están centralizadas en `src/scripts/animations.ts`:

| Animación | Descripción |
|---|---|
| Hero timeline | Entrada secuencial del tag, nombre, alias, descripción y CTA |
| Typewriter | Efecto de escritura para el alias `> R8maxx` |
| Terminal stagger | Líneas del terminal aparecen secuencialmente al hacer scroll |
| Scroll reveals | Elementos con clase `.reveal` se animan al entrar en viewport |
| Nav hide/show | La navegación se oculta al hacer scroll hacia abajo |
| Card parallax | Efecto 3D en las tarjetas de proyecto al mover el ratón |

## Personalización

- **Colores**: Variables CSS en `src/styles/global.css` (`:root`)
- **Contenido**: Editar directamente cada componente en `src/components/`
- **Proyectos**: Modificar `Projects.astro` con tus proyectos reales
- **Experiencia**: Modificar `Experience.astro` con tu trayectoria
- **Links de contacto**: Actualizar URLs en `Contact.astro`

## Licencia

MIT
