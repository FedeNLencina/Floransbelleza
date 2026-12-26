import React from "react";
import "./loader.css";

type LoaderProps = {
  label?: string;
};

// Indicador de carga con la voz de la marca. Reserva su alto para que la
// sección no salte cuando llegan los datos.
export function Loader({ label = "Cargando…" }: LoaderProps) {
  return (
    <div className="loaderWrap" role="status">
      <span className="loaderRing" aria-hidden="true" />
      <span className="loaderLabel">{label}</span>
    </div>
  );
}
