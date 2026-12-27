import React from "react";
import { PageHeader } from "@components/commons/PageHeader/PageHeader";
import { ExternalHint } from "@components/commons/ExternalHint/ExternalHint";
import { ServiceMenu } from "@components/services/ServiceMenu";
import { Footer } from "@components/footer/Footer";
import { ProductServiceContainer } from "../containers/productServiceContainer/ProductServiceContainer";
import { AGENDA_URL } from "src/utils/serviceCategories";
import "./productServices.css";

export default function ProductServices() {
  return (
    <>
      <main>
        <PageHeader
          title="Servicios"
          lead="Manos y pies, pestañas y cejas, y faciales. Los precios y los horarios libres los ves en la agenda cuando reservás."
        >
          <div className="servicesHeaderActions">
            <a
              className="bookCta"
              href={AGENDA_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-book-cta
            >
              Reservá tu turno
              <ExternalHint />
            </a>
          </div>
        </PageHeader>

        <div className="pageWrap servicesMenuWrap">
          <div className="servicesMenu">
            <ServiceMenu />
            <p className="servicesCombos">
              ¿Querés hacerte más de una cosa el mismo día? En la agenda
              también hay combos.
            </p>
          </div>
        </div>

        <section
          className="servicesPhotos"
          aria-labelledby="servicePhotosTitle"
        >
          <div className="pageWrap">
            <h2 className="servicesPhotosTitle" id="servicePhotosTitle">
              Fotos de nuestros trabajos
            </h2>
            <p className="servicesPhotosLead">
              Tocá una foto para verla más grande.
            </p>
            <ProductServiceContainer />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
