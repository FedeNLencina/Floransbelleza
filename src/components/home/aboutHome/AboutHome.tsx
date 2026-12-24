import React from "react";
import logoBadge from "../../../assets/images/logo/logo-badge.png";
import "./aboutHome.css";

// Fotos de Melina y Milagros: cualquier archivo que empiece con "duenas" en
// src/assets/images/about (jpg, jpeg, png o webp) aparece solo, ordenado por
// nombre. Mientras no haya ninguno, la sección se apoya en el logo.
const ownerPhotoModules = import.meta.glob<string>(
  "../../../assets/images/about/duenas*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" }
);

const photoAlts: Record<string, string> = {
  "duenas-1": "Una de las dueñas trabajando en las uñas de una clienta en el salón",
  "duenas-2": "Una de las dueñas haciendo un lifting de pestañas en el salón",
};

const ownerPhotos = Object.keys(ownerPhotoModules)
  .sort()
  .map((path) => {
    const name = path.split("/").pop()!.replace(/\.[^.]+$/, "");
    return {
      src: ownerPhotoModules[path],
      alt: photoAlts[name] ?? "Melina y Milagros en el salón",
    };
  });

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Floran%27s%20Belleza%2C%20Remedios%20de%20Escalada%202193%2C%20Villa%20de%20Mayo";

export function AboutHome() {
  return (
    <section className="ownersSection" aria-labelledby="ownersTitle">
      <div className="container ownersInner">
        <div
          className={`ownersMedia ${
            ownerPhotos.length > 1
              ? "hasPair"
              : ownerPhotos.length === 1
              ? "hasPhoto"
              : ""
          }`}
        >
          {ownerPhotos.length > 0 ? (
            ownerPhotos.slice(0, 2).map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                className="ownersPhoto"
                loading="lazy"
              />
            ))
          ) : (
            <img src={logoBadge} alt="" className="ownersBadge" />
          )}
        </div>

        <div className="ownersText">
          <h2 id="ownersTitle" className="ownersTitle">
            Somos Melina y&nbsp;Milagros
          </h2>
          <p className="ownersParagraph">
            Empezamos como un pequeño salón de manicuría en Villa de Mayo y hoy
            también hacemos pestañas, cejas y tratamientos faciales. Queremos
            que vengas a pasar un lindo momento: te atendemos con tiempo, te
            enseñamos a cuidar tus uñas, tus pestañas y tu piel, y te damos tips
            para que te veas bien entre turno y turno.
          </p>
          <p className="ownersPlace">
            Remedios de Escalada 2193, Villa de Mayo ·{" "}
            <a
              className="ownersPlaceLink"
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Cómo llegar
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
