// Única fuente de los datos que leen Google y WhatsApp. La usan el build
// (vite.config.ts, que genera un HTML por página, el sitemap y el robots.txt)
// y useSeo, que actualiza el <head> al navegar dentro del sitio.
export const SITE_URL = "https://floransbelleza.com.ar";

export type SeoPage = {
  path: string;
  title: string;
  description: string;
};

export const SEO_PAGES: SeoPage[] = [
  {
    path: "/",
    title: "Floran's Belleza · Uñas, pestañas y estética en Villa de Mayo",
    description:
      "Salón de belleza en Villa de Mayo atendido por Melina y Milagros: uñas de manos y pies, pestañas, cejas y faciales. Reservá tu turno online.",
  },
  {
    path: "/servicios",
    title: "Semipermanente, capping, pestañas y cejas | Floran's Belleza",
    description:
      "Semipermanente, capping en gel, soft gel, lifting y extensiones de pestañas, laminado de cejas y faciales en Villa de Mayo. Reservá tu turno online.",
  },
  {
    path: "/talleres",
    title: "Talleres presenciales en Villa de Mayo | Floran's Belleza",
    description:
      "Talleres presenciales en el salón de Floran's Belleza, en Villa de Mayo. Escribinos por WhatsApp y te contamos cómo participar.",
  },
  {
    path: "/about",
    title: "Nosotras: Melina y Milagros | Floran's Belleza",
    description:
      "Conocé a Melina y Milagros, las dueñas de Floran's Belleza, el salón de uñas, pestañas y faciales de Villa de Mayo. Mirá el salón y nuestras reseñas.",
  },
  {
    path: "/contacto",
    title: "Contacto y cómo llegar | Floran's Belleza, Villa de Mayo",
    description:
      "Estamos en Remedios de Escalada 2193, Villa de Mayo. Mirá el mapa, escribinos por WhatsApp o reservá tu turno online en Floran's Belleza.",
  },
];

export const pageUrl = (path: string) => `${SITE_URL}${path}`;

// Ficha del salón para Google. Tiene que coincidir con el perfil de Google
// Maps. Faltan los horarios (openingHoursSpecification): no inventarlos.
export const BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": `${SITE_URL}/#salon`,
  name: "Floran's Belleza",
  alternateName: "Floransbelleza",
  url: pageUrl("/"),
  image: `${SITE_URL}/og-image.jpg`,
  logo: `${SITE_URL}/favicon.png`,
  // El mismo número al que lleva el botón de WhatsApp.
  telephone: "+5491124017141",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Remedios de Escalada 2193",
    addressLocality: "Villa de Mayo",
    addressRegion: "Buenos Aires",
    addressCountry: "AR",
  },
  hasMap:
    "https://www.google.com/maps/dir/?api=1&destination=Floran%27s%20Belleza%2C%20Remedios%20de%20Escalada%202193%2C%20Villa%20de%20Mayo",
  founder: [
    { "@type": "Person", name: "Melina" },
    { "@type": "Person", name: "Milagros" },
  ],
  sameAs: ["https://www.instagram.com/floransbelleza/"],
  potentialAction: {
    "@type": "ReserveAction",
    target: "https://www.tuturno.io/floransbelleza",
  },
};
