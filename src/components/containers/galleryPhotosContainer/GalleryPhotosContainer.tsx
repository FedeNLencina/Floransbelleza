import { GalleryPhotoListItem } from "src/types/GalleryPhotoListItem";
import { GalleryPhotoList } from "../../lists/galleryPhotoList/GalleryPhotoList";
import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../firebase/config.database";
import { Loader } from "@components/loader/Loader";
import { useLocation } from "react-router-dom";

const INSTAGRAM_URL = "https://www.instagram.com/floransbelleza/";

type LoadStatus = "loading" | "ready" | "failed";

const getCollectionName = (pathname: string): string => {
  // La ruta puede venir con barra final (/about/).
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  if (normalizedPath === "/") return "photosGalleryHome";
  if (normalizedPath === "/about") return "photoGalleryAbout";
  return "";
};

export function GalleryPhotosContainer() {
  const [photos, setPhotos] = useState<GalleryPhotoListItem[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const { pathname } = useLocation();

  useEffect(() => {
    const collectionName = getCollectionName(pathname);
    if (!collectionName) {
      setStatus("failed");
      return;
    }

    let cancelled = false;
    setStatus("loading");

    const getData = async () => {
      try {
        const snapshot = await getDocs(collection(db, collectionName));
        const list: GalleryPhotoListItem[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          if (!data.imagePath) return; // una foto sin imagen no se muestra
          list.push({
            id: data.id ?? doc.id,
            title: data.title,
            imagePath: data.imagePath,
          });
        });
        if (cancelled) return;
        setPhotos(list);
        setStatus("ready");
      } catch (e) {
        console.error("No se pudo cargar la galería:", collectionName, e);
        if (!cancelled) setStatus("failed");
      }
    };

    getData();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  if (status === "loading") return <Loader label="Cargando fotos…" />;

  // Sin fotos (error de red o colección vacía): mandamos a Instagram, donde
  // siempre están los trabajos más recientes.
  if (status === "failed" || photos.length === 0) {
    return (
      <p className="galleryFallback">
        {status === "failed" ? "No pudimos cargar las fotos. " : ""}
        Mirá los trabajos más recientes en{" "}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          nuestro Instagram
        </a>
        .
      </p>
    );
  }

  return <GalleryPhotoList galleryPhotoList={photos} />;
}
