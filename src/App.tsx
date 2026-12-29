import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/navbar/Navbar";
import About from "./components/about/About";
import { Home } from "./components/home/Home";
import ProductServices from "./components/productServicies/ProductServices";
import "animate.css";
import React from "react";
import { Courses } from "@components/courses/Courses";
import Contact from "@components/contact/Contact";
import { WhatsAppButton } from "@components/contact/whatssapButton/WhatssapButton";
import { useAosRefresh } from "./hooks/useAosRefresh";
import { useSeo } from "./hooks/useSeo";

// Vive dentro del BrowserRouter para poder escuchar los cambios de ruta.
function RouteEffects() {
  useAosRefresh();
  useSeo();
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <a className="skipLink" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <div id="contenido" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/servicios" element={<ProductServices />} />
          <Route path="/talleres" element={<Courses />} />
          <Route path="/contacto" element={<Contact />} />
        </Routes>
      </div>
      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default App;
