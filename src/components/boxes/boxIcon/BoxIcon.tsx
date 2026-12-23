import React from "react";
import "./boxIcon.css";
import { ServiceInfoHome } from "src/types/ServiceInfoHome";

type BoxIconProps = {
  item: ServiceInfoHome;
  selected: boolean;
  descriptionId: string;
  onSelect: (item: ServiceInfoHome) => void;
};

// Un botón real: se puede elegir con mouse, dedo o teclado (Tab + Enter/Espacio).
export function BoxIcon({ item, selected, descriptionId, onSelect }: BoxIconProps) {
  return (
    <button
      type="button"
      className="text-center divIconContainer"
      aria-pressed={selected}
      aria-controls={descriptionId}
      onClick={() => onSelect(item)}
    >
      {item.icon.path && (
        // El nombre del servicio ya está escrito al lado: el ícono es decorativo.
        <img className="iconImg" src={item.icon.path} alt="" />
      )}
      <span className="iconTitle">{item.title}</span>
    </button>
  );
}
