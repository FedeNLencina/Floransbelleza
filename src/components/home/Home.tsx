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

// Orden pensado para una visitante nueva: primero el trabajo real, después
// quiénes somos y qué hacemos, las reseñas justo antes de pedir la reserva,
// y al final Instagram y el mapa para quien quiere seguir mirando.
export function Home() {
  return (
    <div style={{ overflow: "hidden" }}>
      <Hero />
      <PictureGalery />
      <AboutHome />
      <ServiceHome />
      <Testimonials />
      <Booking />
      <InstagramFeed />
      <Footer />
      <MobileBookingBar />
    </div>
  );
}
