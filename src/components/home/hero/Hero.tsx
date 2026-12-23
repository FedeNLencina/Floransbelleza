import React from "react";
import "./hero.css";
import uniasHero1 from "../../../assets/images/backgrounds/UniasHero1Piel.png";
import uniasHero2 from "../../../assets/images/backgrounds/UniasHero2Piel.png";
import uniasHero3 from "../../../assets/images/backgrounds/UniasHero3Piel.png";
import { useWindowDimensions } from "../../../hooks/useWindowDimention";
import "animate.css";

// Con "menos movimiento" activado, el carrusel queda quieto en la primera foto.
const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Hero() {
  const { isMobile, isDesktop } = useWindowDimensions();
  return (
    <div className="container-fluid hero">
      <div className="row d-flex justify-content-center rowContainer">
        <div className="col-lg-6 col-12 text-center container-fluid heroInfo">
          <div className="titleContainer">
            <h1 className="heroTitle">
              <span className="heroTitleLine">La belleza comienza cuando</span>{" "}
              <span className="heroTitleLine heroTitleAccent">
                decidís ser vos misma
              </span>
            </h1>
          </div>
          {isDesktop && (
            <>
              <div className="heroTextContainer">
                <p className="heroText">
                  Nuestro salón brinda un diseño único y personalizado de uñas,
                  pestañas, tratamientos faciales y depilación. Nuestra
                  dedicación se basa en brindar el mejor servicio de belleza
                  para todas nuestras clientas.
                </p>
              </div>
              <div className="heroButtonContainer">
                <a
                  href="https://www.tuturno.io/floransbelleza"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn heroButton"
                  data-book-cta
                >
                  Reservá tu turno
                </a>
              </div>
            </>
          )}
        </div>
        <div className="col-lg-6 col-12 heroCarousel">
          <div
            id="carouselExampleInterval"
            className="carousel slide"
            data-bs-ride={prefersReducedMotion ? undefined : "carousel"}
          >
            <div className="carousel-inner">
              <div className="carousel-item active" data-bs-interval="3000">
                <img src={uniasHero1} className="carrouselImage" alt="Uñas con diseño hechas en Floran's Belleza" />
              </div>
              <div className="carousel-item " data-bs-interval="3000">
                <img
                  src={uniasHero2}
                  className="img-fluid carrouselImage"
                  alt="Otro diseño de uñas de Floran's Belleza"
                />
              </div>
              <div className="carousel-item " data-bs-interval="3000">
                <img
                  src={uniasHero3}
                  className="img-fluid carrouselImage"
                  alt="Manos con uñas terminadas en el salón"
                />
              </div>
            </div>
          </div>
          {isMobile && (
            <>
              <div className="heroTextContainer">
                <p className="heroText">
                  Nuestro salón brinda un diseño único y personalizado de uñas,
                  pestañas, tratamientos faciales y depilación. Nuestra
                  dedicación se basa en brindar el mejor servicio de belleza
                  para todas nuestras clientas.
                </p>
              </div>
              <div className="heroButtonContainer">
                <a
                  href="https://www.tuturno.io/floransbelleza"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn heroButton"
                  data-book-cta
                >
                  Reservá tu turno
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
