import React from "react";
import { Link } from "react-router-dom";

type ButtonProps = {
  text: string;
  route: string;
};

// Acción secundaria de navegación interna (un link real, no un botón con JS).
export const Button = ({ text, route }: ButtonProps) => (
  <div className="d-flex justify-content-center">
    <Link to={route} className="secondaryCta">
      {text}
    </Link>
  </div>
);
