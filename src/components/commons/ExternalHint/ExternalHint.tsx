import React from "react";

// Aviso discreto en los botones de reserva: la agenda es otro sitio
// (tuturno.io) y se abre en una pestaña nueva. Ícono para la vista, texto
// para lectores de pantalla.
export function ExternalHint() {
  return (
    <>
      <i
        className="fa-solid fa-arrow-up-right-from-square externalHintIcon"
        aria-hidden="true"
      ></i>
      <span className="visually-hidden">
        {" "}
        (abre la agenda online en otra pestaña)
      </span>
    </>
  );
}
