import React, { useEffect, useState } from "react";
import { BoxIconContainer } from "../../containers/boxIconContainer/BoxIconContainer";

import "./serviceHome.css";
import { Button } from "../../commons/Button/Button";
import { Title } from "../../commons/Title/Title";
import { collection, getDocs } from "firebase/firestore";
import { db } from "src/firebase/config.database";
import { ServiceInfoHome } from "src/types/ServiceInfoHome";
import { Loader } from "@components/loader/Loader";

const AGENDA_URL = "https://www.tuturno.io/floransbelleza";

type LoadStatus = "loading" | "ready" | "failed";

export function ServiceHome() {
  const [services, setServices] = useState<ServiceInfoHome[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");

  useEffect(() => {
    let cancelled = false;

    const getData = async () => {
      try {
        const snapshot = await getDocs(collection(db, "servicesHome"));
        const activeServices: ServiceInfoHome[] = [];

        snapshot.forEach((document) => {
          const data = document.data();
          if (!data.isActive || !data.title) return;
          activeServices.push({
            id: document.id,
            title: data.title,
            icon: { path: data.imagePath },
            description: data.description ?? "",
            isActive: true,
          });
        });

        if (cancelled) return;
        setServices(activeServices);
        setStatus("ready");
      } catch (e) {
        console.error("No se pudieron cargar los servicios:", e);
        if (!cancelled) setStatus("failed");
      }
    };

    getData();
    return () => {
      cancelled = true;
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="container-fluid serviceHomeContainer">
        <Title titleText="Nuestros servicios" />
        <Loader label="Cargando servicios…" />
      </div>
    );
  }

  // Si Firebase falla o no hay servicios cargados, la agenda online los tiene todos.
  if (status === "failed" || services.length === 0) {
    return (
      <div className="container-fluid serviceHomeContainer text-center">
        <Title titleText="Nuestros servicios" />
        <p className="serviceHomeHint">
          {status === "failed"
            ? "No pudimos cargar los servicios. "
            : ""}
          Podés verlos con sus horarios en{" "}
          <a href={AGENDA_URL} target="_blank" rel="noopener noreferrer">
            nuestra agenda online
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="container-fluid serviceHomeContainer">
      <Title titleText="Nuestros servicios" />
      <p className="serviceHomeHint">Tocá un servicio para ver de qué se trata.</p>
      <BoxIconContainer items={services} />
      <Button text="Ver todos los servicios" route="/servicios" />
    </div>
  );
}
