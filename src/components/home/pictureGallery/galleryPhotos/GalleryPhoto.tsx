import React from "react";
import { GalleryPhotoListItem } from "src/types/GalleryPhotoListItem";
import { LazyLoadImage } from "react-lazy-load-image-component";

type GalleryPhotoProps = {
  galleryPhoto: GalleryPhotoListItem;
};

// Los títulos vienen de Firebase. La etiqueta visible usa la categoría de la
// carta de servicios (la misma que en la agenda), así una foto lleva directo a
// qué reservar. Un título que no reconocemos queda sin etiqueta, para no
// mostrar una categoría equivocada.
const categoryFor = (title: string): string | undefined => {
  if (/lifting|pesta|ceja|extensi|laminad|perfilad/i.test(title)) {
    return "Pestañas y cejas";
  }
  if (/facial|piel/i.test(title)) return "Faciales";
  if (/uñ|semi|esculp|nail|mani|pedi|capping|gel|esmalt/i.test(title)) {
    return "Manos y pies";
  }
  return undefined;
};

// Descripción de cada foto para quien usa lector de pantalla.
const DESCRIPTIONS: Record<string, string> = {
  Semipermanente: "Uñas cortas con semipermanente azul y ondas sobre base nude",
  Esculpidas: "Uñas esculpidas en fucsia y naranja con diseños de flores",
  NailsArt: "Uñas almendradas nude con dos uñas blancas con hojas negras pintadas",
  Manicure: "Uñas almendradas largas esmaltadas en negro",
  "Lifting de pestañas": "Ojo verde con las pestañas curvadas por un lifting",
  "Extensiones pxp": "Ojo celeste con extensiones de pestañas pelo por pelo",
  "Lifting + laminado": "Pestañas con lifting y cejas peinadas con laminado",
  "Lifting + perfilado": "Pestañas con lifting y cejas perfiladas",
};

export default function GalleryPhoto({ galleryPhoto }: GalleryPhotoProps) {
  const title = galleryPhoto.title?.trim();
  const label = title ? categoryFor(title) : undefined;
  const alt = title
    ? DESCRIPTIONS[title] ?? `${title}, trabajo hecho en Floran's Belleza`
    : "Trabajo realizado en Floran's Belleza";

  return (
    <figure className="box col-lg-3 col-3">
      <div className="imgBx">
        <LazyLoadImage
          src={galleryPhoto.imagePath}
          alt={alt}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      {label && (
        <figcaption className="galleryLabel" aria-hidden="true">
          {label}
        </figcaption>
      )}
    </figure>
  );
}
