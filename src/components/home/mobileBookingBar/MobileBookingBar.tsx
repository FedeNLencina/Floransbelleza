import React, { useEffect, useState } from "react";
import { ExternalHint } from "@components/commons/ExternalHint/ExternalHint";
import "./mobileBookingBar.css";

const BOOKING_URL = "https://www.tuturno.io/floransbelleza";

/**
 * Barra fija de reserva para celular. Aparece cuando la visitante ya pasó el
 * hero y no hay ningún otro botón de reserva a la vista (los marcados con
 * data-book-cta), así nunca hay dos llamados iguales en pantalla.
 * Deja libre la esquina inferior derecha para el botón de WhatsApp.
 */
export function MobileBookingBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const ctas = Array.from(
      document.querySelectorAll<HTMLElement>("[data-book-cta]")
    );
    const onScreen = new Set<Element>();
    let pastHero = window.scrollY > 400;

    const update = () => setVisible(pastHero && onScreen.size === 0);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      });
      update();
    });
    ctas.forEach((cta) => observer.observe(cta));

    const onScroll = () => {
      const next = window.scrollY > 400;
      if (next !== pastHero) {
        pastHero = next;
        update();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className={`mobileBookingBar ${visible ? "isVisible" : ""}`}
      aria-hidden={!visible}
    >
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mobileBookingLink"
        tabIndex={visible ? 0 : -1}
      >
        Reservá tu turno
        <ExternalHint />
      </a>
    </div>
  );
}
