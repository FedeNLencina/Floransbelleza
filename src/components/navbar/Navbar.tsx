import React, { useEffect, useState } from "react";
import { ExternalHint } from "@components/commons/ExternalHint/ExternalHint";
import Logo from "../../assets/images/logo/logo-badge.png";
import "./navbar.css";
import { Link, useLocation } from "react-router-dom";

type BootstrapGlobal = {
  Offcanvas: { getInstance: (el: Element) => { hide: () => void } | null };
};

const NAV_LINKS = [
  { to: "/", label: "Inicio" },
  { to: "/about", label: "Nosotras" },
  { to: "/servicios", label: "Servicios" },
  { to: "/talleres", label: "Talleres" },
  { to: "/contacto", label: "Contacto" },
];

export function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;
  const isAboutPath = currentPath === "/about";
  const isContactPath = currentPath === "/contacto";
  const [colorChange, setColorchange] = useState(true);

  const isAboutOrContactPathAndIsActive =
    colorChange && (isAboutPath || isContactPath);
  const isAboutOrContactPathAndIsInactive =
    !colorChange && (isAboutPath || isContactPath);
  const isNotAboutPathAndIsActive =
    colorChange && !isAboutPath && !isContactPath;

  useEffect(() => {
    const changeNavbarColor = (): void => {
      if (isAboutPath || isContactPath) {
        setColorchange(false);
        if (window.scrollY >= 20) {
          setColorchange(true);
        } else {
          setColorchange(false);
        }
      } else {
        setColorchange(true);
      }
    };

    changeNavbarColor();

    window.addEventListener("scroll", changeNavbarColor);

    return () => window.removeEventListener("scroll", changeNavbarColor);
  }, [currentPath]);

  const scrollToTopSmooth = () => {
    if (window.scrollY <= 200) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  // En celular el menú es un panel lateral: lo cerramos al elegir un destino.
  const closeMobileMenu = () => {
    const panel = document.getElementById("offcanvasNavbar");
    const bootstrap = (window as unknown as { bootstrap?: BootstrapGlobal })
      .bootstrap;
    if (panel && bootstrap) bootstrap.Offcanvas.getInstance(panel)?.hide();
  };

  const handleNavClick = () => {
    closeMobileMenu();
    scrollToTopSmooth();
  };

  const linkStateClass =
    (isAboutOrContactPathAndIsActive && !isAboutOrContactPathAndIsInactive) ||
    isNotAboutPathAndIsActive
      ? "linkActive"
      : "linkInactive";

  return (
    <nav
      className={`navbar sticky-top navbar-expand-lg ${
        (isAboutOrContactPathAndIsActive &&
          !isAboutOrContactPathAndIsInactive) ||
        isNotAboutPathAndIsActive
          ? "navActive"
          : "navInactive"
      }`}
    >
      <div className="container-fluid d-flex justify-content-center">
        <div className="divNavInnerContainer d-flex justify-content-center align-items-center">
          <div className="logoContainer">
            <Link to="/" onClick={handleNavClick}>
              <img src={Logo} alt="Floran's Belleza, ir al inicio" className="logo" />
            </Link>
          </div>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
            aria-controls="offcanvasNavbar"
            aria-label="Abrir menú"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="offcanvas offcanvas-end divLinks"
            tabIndex={-1}
            id="offcanvasNavbar"
            aria-label="Menú"
          >
            <div className="offcanvas-header">
              <img
                src={Logo}
                alt="Floran's Belleza"
                className="logo offcanvas-title"
              />
              <button
                type="button"
                className="btn-close offcanvas-title"
                data-bs-dismiss="offcanvas"
                aria-label="Cerrar menú"
              ></button>
            </div>
            <div className="offcanvas-body linksContainer">
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                {NAV_LINKS.map(({ to, label }) => (
                  <li className="nav-item" key={to}>
                    <Link
                      to={to}
                      className={`navLink ${linkStateClass}`}
                      aria-current={currentPath === to ? "page" : undefined}
                      onClick={handleNavClick}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
                <li className="nav-item">
                  <a
                    href="https://www.tuturno.io/floransbelleza"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navLink navBookLink"
                  >
                    Reservá tu turno
                    <ExternalHint />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
