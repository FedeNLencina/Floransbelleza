import React from "react";
import { ExternalHint } from "@components/commons/ExternalHint/ExternalHint";

import "./serviceHome.css";
import { Link } from "react-router-dom";
import { Title } from "../../commons/Title/Title";
import nailIcon from "../../../assets/images/icons/nail.svg";
import lashIcon from "../../../assets/images/icons/pestanias.svg";
import faceIcon from "../../../assets/images/icons/skinCream.svg";

const AGENDA_URL = "https://www.tuturno.io/floransbelleza";

// Las mismas categorías que la clienta encuentra en la agenda de tuturno.io,
// así lo que lee acá coincide con lo que reserva. Sin precios: están en la agenda.
const CATEGORIES = [
  {
    id: "manicuria",
    name: "Manos y pies",
    icon: nailIcon,
    lead: "Uñas prolijas que te duran semanas.",
    examples:
      "Semipermanente, capping en gel o polygel, soft gel, esmaltado tradicional y belleza de manos.",
    note: "El capping refuerza tu uña natural con gel o polygel (más liviano), el soft gel la alarga y el semipermanente dura mucho más que el esmalte común.",
  },
  {
    id: "pestanias-cejas",
    name: "Pestañas y cejas",
    icon: lashIcon,
    lead: "Una mirada definida sin tener que maquillarte cada mañana.",
    examples:
      "Lifting de pestañas, extensiones pelo por pelo, perfilado, diseño y laminado de cejas.",
    note: "El lifting curva tus pestañas naturales, las extensiones suman pelo por pelo y el laminado peina y fija las cejas.",
  },
  {
    id: "faciales",
    name: "Faciales",
    icon: faceIcon,
    lead: "Un rato para tu piel, pensado según lo que necesita.",
    examples: "Facial profundo personalizado.",
    note: "Lo armamos según tu tipo de piel y lo que necesite ese día, en un rato tranquilo para vos.",
  },
] satisfies Array<{
  id: string;
  name: string;
  icon: string;
  lead: string;
  examples: string;
  note?: string;
}>;

export function ServiceHome() {
  return (
    <section
      className="container-fluid serviceHomeContainer"
      aria-labelledby="servicesTitle"
    >
      <Title titleText="Nuestros servicios" id="servicesTitle" />
      <ul className="serviceMenu">
        {CATEGORIES.map((category) => (
          <li className="serviceItem" key={category.id}>
            <img className="serviceIcon" src={category.icon} alt="" />
            <div className="serviceBody">
              <h3 className="serviceName">{category.name}</h3>
              <p className="serviceLead">{category.lead}</p>
            </div>
            <div className="serviceDetail">
              <p className="serviceExamples">{category.examples}</p>
              {"note" in category && category.note && (
                <p className="serviceNote">{category.note}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="serviceHomeHint">
        ¿Querés hacerte más de una cosa el mismo día? En la agenda también hay
        combos.
      </p>
      <div className="serviceActions">
        <a
          className="bookCta"
          href={AGENDA_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-book-cta
        >
          Reservá tu turno
          <ExternalHint />
        </a>
        <Link className="serviceGalleryLink" to="/servicios">
          Ver fotos de cada servicio
        </Link>
      </div>
    </section>
  );
}
