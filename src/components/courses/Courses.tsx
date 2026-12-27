import React from "react";
import { PageHeader } from "@components/commons/PageHeader/PageHeader";
import { Footer } from "@components/footer/Footer";
import { WHATSAPP_URL } from "src/utils/serviceCategories";
import "./Courses.css";

/*
 * Los talleres se dictan en el salón, pero todavía no tenemos publicados los
 * nombres, las fechas ni los cupos. Hasta tenerlos, la página dice solo lo
 * que es cierto y lleva a preguntar por WhatsApp.
 */
export const Courses = () => {
  return (
    <>
      <main>
        <PageHeader
          title="Talleres"
          lead="Damos talleres presenciales en nuestro salón de Villa de Mayo."
        >
          <p className="coursesText">
            Las fechas, los cupos y cómo anotarte te los contamos por WhatsApp.
          </p>
          <a
            className="secondaryCta coursesCta"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
            Preguntar por los talleres
          </a>
        </PageHeader>
      </main>
      <Footer />
    </>
  );
};
