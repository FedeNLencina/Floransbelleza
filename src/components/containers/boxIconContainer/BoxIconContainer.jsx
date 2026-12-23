import React, { useId, useState } from "react";
import { BoxIcon } from "../../boxes/boxIcon/BoxIcon";
import "./boxIconContainer.css";

// Recibe solo servicios activos (ServiceHome ya filtra y maneja la lista vacía).
export function BoxIconContainer({ items }) {
  const [selectedId, setSelectedId] = useState(items[0]?.id);
  const descriptionId = useId();

  const selectedService =
    items.find((service) => service.id === selectedId) ?? items[0];

  return (
    <div className="container boxIconContainer">
      <div className="row d-flex justify-content-center">
        {items.map((service) => (
          <div className="col-lg-2 col-6 boxIconColumn" key={service.id}>
            <BoxIcon
              item={service}
              selected={service.id === selectedService?.id}
              descriptionId={descriptionId}
              onSelect={(item) => setSelectedId(item.id)}
            />
          </div>
        ))}
      </div>
      {selectedService?.description && (
        <div
          className="text-center boxIconDescriptionContainer"
          id={descriptionId}
          aria-live="polite"
        >
          <p>{selectedService.description}</p>
        </div>
      )}
    </div>
  );
}
