import React from "react";
import "./cardImage.css";
import { ServiceListItem } from "src/types/ServiceListItem";

type CardImageProps = {
  element: ServiceListItem;
  openModal: (imgPath: string) => void;
};

// Una foto de la grilla de servicios: tocarla la abre en grande.
// Los títulos de esta colección de Firebase son nombres viejos de servicios
// (algunos ya no se ofrecen), así que no los mostramos como categoría.
export const CardImage = ({ element, openModal }: CardImageProps) => {
  return (
    <button
      type="button"
      className="servicePhoto"
      data-bs-toggle="modal"
      data-bs-target="#servicePhotoModal"
      onClick={() => openModal(element.imagePath)}
      aria-label="Ver la foto más grande"
    >
      <img src={element.imagePath} alt="" loading="lazy" decoding="async" />
    </button>
  );
};
