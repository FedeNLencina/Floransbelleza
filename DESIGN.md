---
name: Floran's Belleza
description: Salón de belleza de barrio, cálido y prolijo, presentado como la carta del salón.
colors:
  brown: "#624b3b"
  brown-deep: "#4e3b2e"
  blush: "#f8d6cf"
  cream: "#faf2ea"
  cream-soft: "#f1e4d8"
  ink: "#2a211b"
  ink-soft: "#5c4a3d"
  white: "#ffffff"
  warm-paper: "#f7f1ec"
  review-paper: "#fbf3ee"
  photo-placeholder: "#f3ece6"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.9rem, 6vw, 5.25rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.4rem, 4.6vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.05
  quote:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "1.35rem"
    fontWeight: 500
    lineHeight: 1.4
  lead:
    fontFamily: "system-ui, -apple-system, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.1rem, 1.4vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "system-ui, -apple-system, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Josefin Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.01em"
rounded:
  focus: "4px"
  photo-mobile: "14px"
  photo: "20px"
  pill: "999px"
spacing:
  photo-gap: "0.75rem"
  row: "1.75rem"
  before-cta: "2rem"
  page-gutter: "clamp(1.25rem, 4vw, 2rem)"
  section: "clamp(3.5rem, 7vw, 5.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.brown}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.6rem 0.5rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.brown-deep}"
    textColor: "{colors.cream}"
  button-on-dark:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.brown}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.6rem 0.5rem"
    height: "48px"
  button-on-dark-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.brown-deep}"
  button-secondary:
    textColor: "{colors.brown}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.5rem 0.5rem"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.brown}"
    textColor: "{colors.cream}"
  mobile-booking-bar:
    backgroundColor: "{colors.brown}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    height: "52px"
  service-photo:
    backgroundColor: "{colors.photo-placeholder}"
    rounded: "{rounded.photo}"
  service-photo-mobile:
    rounded: "{rounded.photo-mobile}"
  owners-block:
    backgroundColor: "{colors.brown}"
    textColor: "{colors.cream}"
    padding: "6rem 0"
---

# Design System: Floran's Belleza

## Overview

**Creative North Star: "La carta del salón"**

El sitio se lee como la carta que te dan al sentarte en el salón: nombres grandes, una explicación corta debajo y una línea fina entre una cosa y la siguiente. Es cálido y prolijo, cercano como un salón de barrio y con una terminación cuidada.

El color del sitio es sobrio para que el color lo pongan los trabajos. Sobre fondos blancos y papeles cálidos, las fotos reales de uñas y pestañas son lo más saturado de la pantalla. El marrón del logo marca dos cosas: dónde se reserva y quiénes atienden.

La densidad es baja. Cada sección tiene un título, un contenido y, como mucho, un pedido principal. Los componentes son suaves y seguros: botones en píldora bien llenos, fotos de esquinas redondeadas y respuestas cortas, sin rebotes.

**Key Characteristics:**
- Títulos grandes en serif de alto contraste; la itálica queda para la voz de la marca y de las clientas.
- Marrón, crema y blanco como base; el rosa aparece apenas.
- Listas separadas por líneas finas, sin tarjetas.
- Fotos propias con esquinas redondeadas.
- Superficies planas en reposo.
- Un solo estilo de botón para reservar en todo el sitio.

## Colors

Una paleta corta y cálida, tomada del logo, que deja el color fuerte a las fotos.

### Primary
- **Marrón Logo** (`brown`): botones de reserva, links de texto, el bloque de las dueñas, íconos de servicios y anillo de foco.
- **Marrón Logo Profundo** (`brown-deep`): estado hover y foco del marrón, y texto de las etiquetas sobre fotos.

### Secondary
- **Rubor** (`blush`): la ola del pie (al 55 % de opacidad) y el texto seleccionado. Es un toque de la marca y no se usa para acciones.

### Neutral
- **Crema** (`cream`): texto sobre marrón, botón invertido sobre fotos oscuras y fondo del modal de fotos.
- **Crema Suave** (`cream-soft`): párrafos largos sobre el bloque marrón.
- **Tinta** (`ink`): títulos y texto principal. Es un marrón casi negro.
- **Tinta Suave** (`ink-soft`): bajadas, detalles y notas.
- **Blanco** (`white`): fondo base y barra de navegación.
- **Papel Cálido** (`warm-paper`): fondo de la sección de fotos de Servicios y del mapa.
- **Papel de Reseñas** (`review-paper`): fondo de las reseñas.
- **Espera de Foto** (`photo-placeholder`): fondo de una foto mientras carga.

Las líneas finas usan el Marrón Logo con transparencia: 22 % en las listas de servicios, 25 % en las reseñas y 15 % en el menú del celular.

### Named Rules
**La Regla del Marrón que Reserva.** Un botón lleno en marrón siempre lleva a reservar. Las demás acciones usan contorno o texto subrayado.

**La Regla de la Foto Protagonista.** Lo más saturado de la pantalla son los trabajos. Si un fondo o un adorno compite con las uñas de la foto, sobra.

## Typography

**Display Font:** Cormorant Garamond (con Georgia, Times New Roman)
**Body Font:** la fuente del sistema (system-ui, Segoe UI, Helvetica Neue, Arial)
**Label Font:** Josefin Sans (con system-ui)

**Character:** Cormorant aporta el tono boutique y Josefin Sans, geométrica, ordena la navegación y los botones. El texto corrido usa la fuente del sistema porque carga al instante y se lee bien en el celular.

### Hierarchy
- **Display** (600, `display`, interlínea 1): título de las páginas internas y "Somos Melina y Milagros". El título de Inicio usa una medida propia, `clamp(2.6rem, 4.6vw, 4.25rem)`, y 2.5rem por debajo de 500px.
- **Headline** (600, `headline`, 1.05): títulos de sección.
- **Title** (600, `title`, 1.05): nombre de cada servicio; baja a 1.65rem en el celular.
- **Quote** (500 itálica, `quote`, 1.4): reseñas. La bajada de la galería usa la misma voz a 1.4rem.
- **Lead** (400, `lead`, 1.55): bajada de cada página y párrafos destacados. Ancho máximo de 36ch a 52ch, o 38rem en las páginas internas.
- **Body** (400, `body`, 1.5): texto general. Ancho máximo de 36rem o 60ch.
- **Small** (400, `small`, 1.6): detalles y notas. Las notas van en itálica.
- **Label** (600, `label`, 0.01em): botones, navegación, encabezados del pie, autoras de reseñas y links secundarios. Siempre en mayúscula y minúscula normal.

### Named Rules
**La Regla de la Itálica con Voz.** La itálica de Cormorant se reserva para cuando alguien habla: la frase de la marca, la bajada de la galería y las reseñas.

**La Regla de la Serif Grande.** Cormorant tiene letras bajas y trazos finos. No baja de 1.25rem y nunca se usa para párrafos informativos.

## Layout

El contenido de Inicio y de las páginas internas entra en 1120px; las listas, las reseñas y el feed de Instagram, en 1072px. El margen lateral de las páginas internas es `page-gutter`.

- **Inicio:** dos columnas iguales, texto a la izquierda y mosaico de fotos a la derecha (una grande y dos apiladas). Los títulos de las secciones van centrados.
- **Páginas internas (Servicios, Talleres):** todo alineado a la izquierda. La lista de servicios se limita a 46rem para que se lea como una carta.
- **Ritmo vertical:** cada sección respira entre 3.5rem y 6rem arriba y abajo. Las filas de servicios usan `row`. Antes de un botón van unos 2rem.

**Cortes:** 992px separa escritorio de tablet y celular (se abre la navegación y el bloque de las dueñas pasa a dos columnas). 768px cambia las filas de servicios y la grilla de fotos de cuatro a dos columnas. 576px deja las reseñas en una columna y muestra solo tres. 500px ajusta los últimos detalles del celular.

En el celular, el título, la bajada y el botón de reserva aparecen antes que las fotos. La esquina inferior derecha queda libre para el botón de WhatsApp: la barra de reserva termina a 92px de ese borde.

## Elevation & Depth

El sistema es plano. La profundidad sale de alternar fondos (blanco, papel cálido, marrón) y de las líneas finas. Las secciones no proyectan sombra y las fotos en reposo tampoco.

### Shadow Vocabulary
- **Barra flotante** (`box-shadow: 0 0 0 1.5px var(--cream), 0 6px 18px rgba(62, 45, 33, 0.28)`): solo la barra de reserva del celular. El anillo crema la separa del bloque marrón.
- **Foto levantada** (`box-shadow: 0 25px 40px rgba(85, 85, 85, 0.5)`): solo la foto de la galería de Inicio bajo el mouse.
- **Anillo de foco sobre relleno** (`box-shadow: 0 0 0 5px rgb(98, 75, 59)`): acompaña al contorno crema cuando el foco cae sobre un botón o un fondo marrón.

### Named Rules
**La Regla del Plano por Defecto.** En reposo, todo es plano. Solo lleva sombra lo que flota sobre la página o responde al mouse.

## Shapes

Hay dos formas principales: la píldora para lo que se toca y el rectángulo de esquinas suaves para lo que se mira.

- **Píldora** (`pill`): todos los botones, la barra de reserva y las etiquetas sobre fotos. En el celular las etiquetas pueden ocupar dos líneas y pasan a 12px.
- **Fotos, feed, mapa y modal** (`photo`): las fotos bajan a `photo-mobile` en la tira de Inicio, las fotos de las dueñas y la grilla de Servicios. En escritorio, las fotos de las dueñas usan 18px.
- **Proporción:** las fotos de trabajos en grilla son verticales, 4:5. La galería de Inicio usa cuadrados de 250px en escritorio.
- **Círculo:** solo el logo.
- **Línea fina** (1px, marrón con transparencia): separa filas y reseñas.
- **Ola:** una sola, rosa, al final del pie.

## Components

Los componentes son suaves y seguros: se reconocen enseguida, responden rápido y no rebotan.

### Buttons
- **Shape:** píldora completa, con 48px de alto mínimo. El relleno superior es apenas mayor que el inferior para centrar a la vista Josefin Sans.
- **Primary:** Marrón Logo con texto Crema. Dice "Reservá tu turno" y lleva un ícono chico que avisa que la agenda se abre en otra pestaña.
- **On dark:** sobre fotos oscuras se invierte, Crema con texto Marrón Logo; en hover pasa a blanco.
- **Secondary:** contorno marrón de 1.5px y fondo transparente; en hover se llena de marrón. Es para acciones que no son reservar, como preguntar por los talleres.
- **Hover / Focus:** el color cambia en 180ms con ease-out; al apretar, el botón principal baja 1px. El foco de teclado usa un contorno de 2px separado 3px.
- **Text link:** Marrón Logo, peso 600, subrayado de 1px que pasa a 2px en hover, con un área de toque de 44px.

### Chips
- **Style:** etiqueta del servicio sobre la foto, abajo a la izquierda. Crema al 94 %, texto Marrón Logo Profundo, Josefin Sans 600 de 0.85rem (0.75rem en el celular). Es informativa, no se toca.

### Cards / Containers
El sistema no usa tarjetas. El contenido se agrupa con fondos de ancho completo y líneas finas.

### Navigation
- **Escritorio:** barra blanca fija arriba, logo circular de 84px a la izquierda y links en Josefin Sans 600. El subrayado crece en hover (400ms) y queda fijo en la página actual. La reserva cierra la barra como píldora marrón.
- **Celular y tablet:** logo de 64px y panel lateral con filas de 52px separadas por líneas finas. El botón de reserva ocupa todo el ancho al final.
- **Sobre foto:** en Nosotras y Contacto, en escritorio, la barra es transparente con links claros y pasa a blanca al bajar 20px.

### La carta de servicios
Una fila por categoría, separada por líneas finas: nombre en serif, beneficio en Tinta, qué incluye en Tinta Suave y una nota en itálica. En Inicio suma un ícono marrón de 56px (40px en el celular) y reparte la fila en dos columnas de texto. No muestra precios.

### Las reseñas
Citas en Cormorant itálica sobre Papel de Reseñas, con una línea fina arriba y el nombre de la clienta abajo. Todas a la vista, sin carrusel.

### El bloque de las dueñas
El momento fuerte de Inicio: fondo Marrón Logo de ancho completo, título Display en Crema y dos fotos verticales escalonadas, la segunda 3.5rem más abajo (2.5rem en tablet y celular).

### La grilla de fotos
Cuatro columnas en escritorio y dos en el celular. Con mouse, la foto se acerca un 3 % en 300ms. Al tocarla se abre en un modal crema, sin borde.

### La barra de reserva del celular
Píldora marrón fija abajo, solo en Inicio. Aparece después de bajar 400px y se esconde cuando hay otro botón de reserva a la vista. Entra desde abajo en 320ms con `cubic-bezier(0.16, 1, 0.3, 1)`.

### Encabezados de página
- **Encabezado de carta:** título Display y bajada, alineados a la izquierda sobre blanco. Lo usan Servicios y Talleres.
- **Encabezado con foto:** variante válida, usada en Nosotras y Contacto. Foto de ancho completo con una capa negra al 50 %, título y subtítulo centrados en blanco y navegación transparente en escritorio.

## Do's and Don'ts

### Do:
- **Do** usar el botón marrón lleno solo para reservar, siempre con el mismo texto y el aviso de que abre otra pestaña.
- **Do** invertir el botón a crema cuando va sobre una foto oscura.
- **Do** mostrar fotos reales de trabajos hechos en el salón, con esquinas de 20px (14px en las grillas del celular).
- **Do** separar los elementos de una lista con líneas finas de 1px en marrón con transparencia.
- **Do** mantener un área de toque de 44px o más en links y de 48px en botones.
- **Do** poner una capa oscura al 50 % sobre cualquier foto que lleve texto encima.
- **Do** respetar a quien pidió menos movimiento: sin entradas animadas ni desplazamientos suaves.
- **Do** dejar libre la esquina inferior derecha del celular para el botón de WhatsApp.

### Don't:
- **Don't** agregar sombras a secciones, listas o fotos en reposo.
- **Don't** meter los servicios o las reseñas en tarjetas.
- **Don't** mostrar dos botones de reserva iguales a la vez en la pantalla del celular.
- **Don't** usar el rosa Rubor en botones, links o texto.
- **Don't** escribir párrafos informativos en Cormorant ni usar su itálica como simple énfasis.
- **Don't** depender del hover para mostrar información: en el celular no existe.
- **Don't** cambiar la paleta o las tipografías en una sola página.
