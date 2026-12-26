import React from "react";
import { ExternalHint } from "@components/commons/ExternalHint/ExternalHint";
import "./booking.css";

export function Booking() {
  return (
    <section className="bookingContainer w-100" aria-labelledby="bookingTitle">
      <div className="blackBackground"></div>
      <div className="container d-flex flex-column justify-content-center">
        <div className="bookingContentContainer text-center">
          <h2 className="bookingTitle" id="bookingTitle">
            Te guardamos un lugar
          </h2>
          <p className="bookingParagraph">
            Elegí el servicio, el día y el horario que te queden cómodos.
            Nosotras nos ocupamos del resto.
          </p>
        </div>
        <div className="d-flex flex-column align-items-center">
          <a
            href="https://www.tuturno.io/floransbelleza"
            target="_blank"
            rel="noopener noreferrer"
            className="bookCta bookCta--onDark"
            data-book-cta
          >
            Reservá tu turno
            <ExternalHint />
          </a>
          <p className="bookingNote">
            La agenda se abre en tuturno.io, con horarios, precios y disponibilidad.
          </p>
        </div>
      </div>
    </section>
  );
}
