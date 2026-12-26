# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Principal: mujeres de Villa de Mayo (provincia de Buenos Aires, Argentina) y alrededores que buscan un salón de uñas o de belleza por primera vez. Llegan comparando opciones, casi siempre desde el celular, y quieren saber rápido qué hace el salón, si los trabajos son buenos y cómo sacar un turno.

Secundario: clientas actuales que vuelven a reservar y personas interesadas en los talleres presenciales del salón.

## Product Purpose

Sitio de marketing de Floran's Belleza ("Floransbelleza"), un salón de belleza atendido por Melina y Milagros. La función principal del sitio es que una visitante nueva de la zona termine reservando un turno en la agenda online de tuturno.io (https://www.tuturno.io/floransbelleza). El éxito se mide en turnos reservados. WhatsApp, Instagram y el mapa ayudan a lograrlo, pero no lo reemplazan.

## Positioning

Un salón de barrio atendido por sus dos dueñas. Su fuerte es el diseño de uñas personalizado, y además ofrecen pestañas, cejas y tratamientos faciales, así la clienta puede cuidarse más allá de manos y pies en un solo lugar. Prometen un momento tranquilo y agradable ("un lindo momento para una misma") con profesionales muy bien capacitadas.

## Operating Context

- Los turnos se reservan fuera del sitio, en tuturno.io, donde figuran los servicios y la disponibilidad.
- WhatsApp (https://wa.link/0w0a34) es un canal de contacto directo mediante un botón flotante. Instagram (@floransbelleza) es la vidriera principal y está embebido con Elfsight.
- Dirección: Remedios de Escalada 2193, Villa de Mayo, con un mapa de Google Maps embebido.
- Todos los textos para visitantes están en español rioplatense (con voseo: "Comenzá", "querés").

## Capabilities and Constraints

- Stack: React 18 + Vite + TypeScript, React Router, Bootstrap 5 (CDN), AOS / animate.css, Firebase. Publicado en Vercel como SPA (todas las rutas redirigen a /).
- Rutas: Inicio (/), Nosotras (/about), Servicios (/servicios), Talleres (/talleres), Contacto (/contacto).
- Servicios (según la agenda de tuturno.io): Manicuría (manos y pies: semipermanente, capping en gel o polygel, soft gel, esmaltado tradicional, belleza de manos), Pestañas y cejas (lifting, extensiones pelo por pelo, perfilado, diseño y laminado), Faciales (facial profundo personalizado) y Combos. No ofrecen depilación ni body up.
- Talleres: cursos presenciales que se dictan en el salón y que ya están en marcha. La página actual es provisoria (tarjetas de "Cursos online") y no los refleja. Todavía no están documentados los nombres, fechas, precios ni la forma de inscripción: hay que preguntarlos antes de escribir nada.
- El sitio no muestra precios. No inventarlos.

## Brand Commitments

- Nombre: Floran's Belleza (como usuario y en forma de dominio, "Floransbelleza"). El logo está en src/assets/images/logo.
- Frase de marca en uso: "La belleza comienza cuando decidís ser vos misma" (hoy figura escrita como "decides ser tu misma").
- Tono: cálido, cercano y personal; las dueñas le hablan directamente a la clienta.

## Evidence on Hand

- Reseñas reales de clientas (Google) en src/utils/testimonials.ts, con sus nombres.
- Fotos reales de trabajos: uñas (src/assets/images/unias), pestañas (src/assets/images/pestanias), imágenes del hero (src/assets/images/backgrounds) y fotos de "Nosotras" (src/assets/images/about).
- Feed de Instagram en vivo.
- No hay: precios, certificaciones, cantidad de clientas, prensa ni detalles de los talleres. No inventar nada de esto.

## Product Principles

1. Todas las páginas llevan a reservar: el link a tuturno.io siempre está a un paso, sobre todo en el celular.
2. Mostrar el trabajo: las fotos reales de resultados reales son el mejor argumento para una visitante nueva.
3. Local y personal antes que genérico: nombrar a las dueñas, el barrio y las clientas reales; evitar el lenguaje genérico de la industria de la belleza.
4. Generar confianza antes de pedir: las reseñas, la ubicación visible y el feed de Instagram responden "¿es bueno este lugar?" antes de que la visitante se decida.
