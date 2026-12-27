import React from "react";

interface ModalImageProps {
  imgPath: string;
}

// La foto en grande. Se cierra con la cruz, con Esc o tocando afuera.
export function ModalImage({ imgPath }: ModalImageProps) {
  return (
    <div
      className="modal fade photoModal"
      id="servicePhotoModal"
      tabIndex={-1}
      aria-labelledby="servicePhotoModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h2 className="modal-title" id="servicePhotoModalLabel">
              Trabajo hecho en el salón
            </h2>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Cerrar"
            ></button>
          </div>
          {imgPath && (
            <img src={imgPath} alt="Trabajo hecho en Floran's Belleza" />
          )}
        </div>
      </div>
    </div>
  );
}
