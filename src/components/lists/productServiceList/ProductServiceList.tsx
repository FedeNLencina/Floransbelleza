import React, { useState } from "react";
import { CardImage } from "../../cardImage/CardImage";
import { ServiceListItem } from "src/types/ServiceListItem";
import { ModalImage } from "@components/cardImage/modalImage/ModalImage";

type ProductServiceListProps = {
  services: ServiceListItem[];
};

export const ProductServiceList = ({ services }: ProductServiceListProps) => {
  const [imgPath, setImgPath] = useState<string>("");
  const [serviceTitle, setServiceTitle] = useState<string>("");

  const openModal = (imgPath: string, serviceTitle: string) => {
    setImgPath(imgPath);
    setServiceTitle(serviceTitle);
  };

  return (
    <>
      <div className="row">
        {services.map((service, index) => (
          <CardImage
            element={service}
            key={service.id ?? index}
            openModal={openModal}
          />
        ))}
      </div>
      {/* Un solo modal compartido: antes se repetía uno por servicio, con el mismo id. */}
      <ModalImage imgPath={imgPath} title={serviceTitle} />
    </>
  );
};
