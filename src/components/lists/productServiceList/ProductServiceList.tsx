import React, { useState } from "react";
import { CardImage } from "../../cardImage/CardImage";
import { ServiceListItem } from "src/types/ServiceListItem";
import { ModalImage } from "@components/cardImage/modalImage/ModalImage";

type ProductServiceListProps = {
  services: ServiceListItem[];
};

export const ProductServiceList = ({ services }: ProductServiceListProps) => {
  const [imgPath, setImgPath] = useState<string>("");
  const openModal = (imgPath: string) => setImgPath(imgPath);

  return (
    <>
      <ul className="servicePhotoGrid">
        {services.map((service, index) => (
          <li key={service.id ?? index}>
            <CardImage element={service} openModal={openModal} />
          </li>
        ))}
      </ul>
      {/* Un solo modal compartido para todas las fotos. */}
      <ModalImage imgPath={imgPath} />
    </>
  );
};
