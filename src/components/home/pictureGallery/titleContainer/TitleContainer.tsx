import React from "react";
import "./titleContainer.css";
import { Title } from "../../../commons/Title/Title";

export function TitleContainer() {
  return (
    <div className="pictureGalleryTitle">
      <Title titleText="Mirá nuestros trabajos" />
      <p className="galleryTagline">Detené el tiempo, mantenete bella</p>
    </div>
  );
}
