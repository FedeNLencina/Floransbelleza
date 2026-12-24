import React from "react";
import { ExternalHint } from "@components/commons/ExternalHint/ExternalHint";
import "./hero.css";
import heroSemipermanente from "../../../assets/images/hero/hero-semipermanente.jpg";
import heroEsculpidas from "../../../assets/images/hero/hero-esculpidas.jpg";
import heroExtensiones from "../../../assets/images/hero/hero-extensiones.jpg";

const AGENDA_URL = "https://www.tuturno.io/floransbelleza";

/*
 * Un solo bloque de texto para todos los tamaños y, al lado, trabajos reales
 * del salón (uñas y pestañas) en vez de una foto de catálogo. En el celular:
 * título → qué hacemos y dónde → reservar → tira de tres fotos chicas.
 */
export function Hero() {
  return (
    <section className="container hero" aria-labelledby="heroTitle">
      <div className="heroInfo">
        <h1 className="heroTitle" id="heroTitle">
          <span className="heroTitleLine">La belleza comienza cuando</span>{" "}
          <span className="heroTitleLine heroTitleAccent">
            decidís ser vos misma
          </span>
        </h1>
        <p className="heroText">
          Uñas de manos y pies, pestañas, cejas y faciales en Villa de Mayo, de
          la mano de Melina y Milagros.
        </p>
        <a
          href={AGENDA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bookCta heroCta"
          data-book-cta
        >
          Reservá tu turno
          <ExternalHint />
        </a>
      </div>
      <div className="heroMosaic">
        <img
          className="heroPhoto heroPhotoMain"
          src={heroSemipermanente}
          alt="Uñas cortas con semipermanente azul y ondas sobre base nude"
          width={640}
          height={800}
        />
        <img
          className="heroPhoto"
          src={heroEsculpidas}
          alt="Uñas esculpidas en fucsia y naranja con diseños de flores"
          width={640}
          height={800}
        />
        <img
          className="heroPhoto"
          src={heroExtensiones}
          alt="Ojo celeste con extensiones de pestañas pelo por pelo"
          width={640}
          height={800}
        />
      </div>
    </section>
  );
}
