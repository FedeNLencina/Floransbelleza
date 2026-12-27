import React from "react";
import { SERVICE_CATEGORIES } from "src/utils/serviceCategories";
import "./serviceMenu.css";

// La carta del salón: una fila por categoría, con qué es y qué incluye.
export function ServiceMenu() {
  return (
    <ul className="serviceCarta">
      {SERVICE_CATEGORIES.map((category) => (
        <li className="serviceCartaItem" key={category.id} id={category.id}>
          <h2 className="serviceCartaName">{category.name}</h2>
          <p className="serviceCartaLead">{category.lead}</p>
          <p className="serviceCartaExamples">{category.examples}</p>
          <p className="serviceCartaNote">{category.note}</p>
        </li>
      ))}
    </ul>
  );
}
