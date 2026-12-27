// Las mismas categorías que la clienta encuentra en la agenda de tuturno.io,
// así lo que lee en el sitio coincide con lo que reserva. Sin precios: están
// en la agenda.
export type ServiceCategory = {
  id: string;
  name: string;
  lead: string;
  examples: string;
  note: string;
};

export const AGENDA_URL = "https://www.tuturno.io/floransbelleza";
export const WHATSAPP_URL = "https://wa.link/0w0a34";
export const INSTAGRAM_URL = "https://www.instagram.com/floransbelleza/";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "manos-y-pies",
    name: "Manos y pies",
    lead: "Uñas prolijas que te duran semanas.",
    examples:
      "Semipermanente, capping en gel o polygel, soft gel, esmaltado tradicional y belleza de manos.",
    note: "El capping refuerza tu uña natural con gel o polygel (más liviano), el soft gel la alarga y el semipermanente dura mucho más que el esmalte común.",
  },
  {
    id: "pestanias-y-cejas",
    name: "Pestañas y cejas",
    lead: "Una mirada definida sin tener que maquillarte cada mañana.",
    examples:
      "Lifting de pestañas, extensiones pelo por pelo, perfilado, diseño y laminado de cejas.",
    note: "El lifting curva tus pestañas naturales, las extensiones suman pelo por pelo y el laminado peina y fija las cejas.",
  },
  {
    id: "faciales",
    name: "Faciales",
    lead: "Un rato para tu piel, pensado según lo que necesita.",
    examples: "Facial profundo personalizado.",
    note: "Lo armamos según tu tipo de piel y lo que necesite ese día, en un rato tranquilo para vos.",
  },
];
