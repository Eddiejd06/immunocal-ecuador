## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

---

## Reglas de contenido y texto (sin marcas de IA)

### Lo que NUNCA debes hacer:
- ❌ Preguntas retóricas excesivas (máximo 1–2 por sección de contenido).
- ❌ Plantillas repetitivas como `"IDEAL PARA"`, `"EN LA PRÁCTICA"`, `"NUTRICIÓN CELULAR"` o `"bienestar integral"`.
- ❌ Jerga genérica de marketing: `"respaldo científico"`, `"nutrición celular especializada"`, `"bienestar integral"`, `"envejecimiento activo"`.
- ❌ Textos largos sin saltos de línea claros.
- ❌ Dejar marcadores sin completar como `[EDITAR: ...]` o `[PENDIENTE]`.
- ❌ Mencionar entidades regulatorias de otros países (como INVIMA); en Ecuador el ente regulador es **ARCSA**.

### Lo que SÍ debes hacer:
- ✅ Usar datos concretos: nombres de estudios (ej. Sekhar et al., 2011), instituciones (Universidad McGill, PDR, CPS), cifras reales y precios exactos en USD.
- ✅ Escribir frases cortas y directas, como si hablaras con un cliente real en Ecuador.
  - Ejemplo bueno: *"Lo agitas en frío y listo."*
  - Ejemplo malo: *"Es la forma más sencilla de integrar este suplemento a tu rutina diaria."*
- ✅ Incluir testimonios reales con nombre y ciudad.
- ✅ Completar todos los campos y validar el contenido antes de entregar el código.

---

## Estructura del código (Astro + TypeScript + Tailwind)

- ✅ Usar HTML semántico real: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- ✅ Mantener jerarquía estricta de encabezados: un solo `<h1>` en portada → `<h2>` por sección → `<h3>` en tarjetas o subtemas.
- ✅ Evitar `<div>` envoltorios innecesarios y scripts huérfanos en `<head>`.
- ✅ Evitar estilos `inline` (`style="..."`); usar variables CSS en `src/estilos/` y clases de Tailwind limpias.
- ✅ Separar componentes por responsabilidad única dentro de `src/componentes/`.
- ✅ Centralizar datos, textos y precios en `src/datos/configuracionSitio.ts` con interfaces TypeScript estrictas.
- ✅ Mantener el JavaScript del cliente ligero (sin instalar librerías externas innecesarias).
- ✅ Ejecutar `npm run build` después de cada cambio para confirmar que Astro y TypeScript compilan sin errores.

---

## Clases CSS y nombres en español

Todo lo personalizado (componentes, variables, archivos y clases propias) debe ir en español:

| ❌ No hacer | ✅ Hacer |
|---|---|
| `container-principal` | `contenedor-principal` |
| `boton-cta` | `boton-accion` |
| `card-producto` | `tarjeta-producto` |
| `footer` | `pie-pagina` |
| `navbar` | `barra-navegacion` |
| `logo` | `logotipo` |
| `menu` | `menu-navegacion` |
| `formulario-contacto` | `formulario-contacto` |
| `lista-productos` | `lista-productos` |

**Excepciones aceptables en inglés:** utilidades de Tailwind (`flex`, `grid`, `absolute`, `relative`, `gap-4`), atributos estándar (`data-testid`, `aria-label`) y clases de librerías de iconos.

---

## Paleta de colores con códigos HEX

Centralizar la paleta en la hoja de estilos global (`:root`) antes de agregar colores nuevos:

```css
:root {
  --color-primario: #1A365D;
  --color-secundario: #2D3748;
  --color-acento: #E53E3E;
  --color-fondo-claro: #F7FAFC;
  --color-texto-principal: #1A202C;
  --color-texto-secundario: #4A5568;
  --color-borde: #E2E8F0;
  --color-exito: #38A169;
  --color-advertencia: #D69E2E;
  --color-error: #C53030;
}