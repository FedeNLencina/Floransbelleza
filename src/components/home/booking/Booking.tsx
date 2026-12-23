import React from "react";
import "./booking.css";

export function Booking() {
  return (
    <div
      className="bookingContainer w-100"
    >
      <div className="blackBackground"></div>
      <div className="container d-flex flex-column justify-content-center">
        <div className="bookingContentContainer text-center">
          <h2 className="bookingTitle">Reservá tu turno online</h2>
          <p className="bookingParagraph">
            En nuestra agenda online elegís el servicio, el día y el horario
            que te quedan cómodos. La agenda se abre en tuturno.io.
          </p>
        </div>
        <div className="d-flex justify-content-center">
          <a
            href="https://www.tuturno.io/floransbelleza"
            target="_blank"
            rel="noopener noreferrer"
            className="btn bookingButton"
            data-book-cta
          >
            Reservá tu turno
          </a>
        </div>
      </div>
    </div>
  );
}
