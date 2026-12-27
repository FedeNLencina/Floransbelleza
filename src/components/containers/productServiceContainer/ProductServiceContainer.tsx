import React, { useEffect, useState } from "react";
import { ProductServiceList } from "../../lists/productServiceList/ProductServiceList";
import { ServiceListItem } from "src/types/ServiceListItem";
import { getDocs, collection } from "firebase/firestore";
import { db } from "src/firebase/config.database";
import { Loader } from "@components/loader/Loader";
import { INSTAGRAM_URL } from "src/utils/serviceCategories";

type LoadStatus = "loading" | "ready" | "failed";

export const ProductServiceContainer = () => {
  const [services, setServices] = useState<ServiceListItem[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");

  useEffect(() => {
    let cancelled = false;
    const getData = async () => {
      try {
        const snapshot = await getDocs(collection(db, "servicesGallery"));
        const list: ServiceListItem[] = [];
        snapshot.forEach((document) => {
          const data = document.data();
          // Igual que en el inicio: un servicio con isActive en false no se muestra.
          if (data.isActive === false || !data.image) return;
          list.push({
            id: data.id ?? document.id,
            title: data.title,
            imagePath: data.image,
            description: "",
          });
        });
        if (cancelled) return;
        setServices(list);
        setStatus("ready");
      } catch (e) {
        console.error("No se pudieron cargar las fotos de servicios:", e);
        if (!cancelled) setStatus("failed");
      }
    };

    getData();
    return () => {
      cancelled = true;
    };
  }, []);

  if (status === "loading") return <Loader label="Cargando fotos…" />;

  // Sin fotos: mandamos a Instagram, donde siempre están las más recientes.
  if (status === "failed" || services.length === 0) {
    return (
      <p className="servicesPhotosFallback">
        {status === "failed" ? "No pudimos cargar las fotos. " : ""}
        Mirá los trabajos más recientes en{" "}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          nuestro Instagram
        </a>
        .
      </p>
    );
  }

  return <ProductServiceList services={services} />;
};
