import React from "react";
import { Hero } from "./hero/Hero";
import { AboutHome } from "./aboutHome/AboutHome";
import { ServiceHome } from "./serviceHome/ServiceHome";
import { Testimonials } from "../testimonials/Testimonials";
import { Booking } from "./booking/Booking";
import { PictureGalery } from "./pictureGallery/PictureGalery";
import { InstagramFeed } from "./instagramFeed/InstagramFeed";
import { Footer } from "../footer/Footer";
import { MobileBookingBar } from "./mobileBookingBar/MobileBookingBar";

// Orden pensado para una visitante nueva: primero el trabajo real (galería e
// Instagram juntos), después quiénes somos y qué hacemos, las reseñas pegadas
// a los servicios y justo antes de pedir la reserva. La visita termina en la
// reserva y en el pie con la dirección y el mapa.
export function Home() {
  return (
    <div style={{ overflow: "hidden" }}>
      <main>
        <Hero />
        <PictureGalery />
        <InstagramFeed />
        <AboutHome />
        <ServiceHome />
        <Testimonials />
        <Booking />
      </main>
      <Footer quietBooking />
      <MobileBookingBar />
    </div>
  );
}
