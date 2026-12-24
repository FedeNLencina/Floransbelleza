import React from "react";
import "./testimonials.css";
import { testimonials } from "../../utils/testimonials";
import { Title } from "../commons/Title/Title";

// Reseñas a la vista, sin carrusel: seis en escritorio y tablet, las tres
// primeras apiladas en el celular.
export function Testimonials() {
  return (
    <section className="reviewsSection" aria-labelledby="reviewsTitle">
      <Title titleText="Lo que dicen nuestras clientas" id="reviewsTitle" />
      <ul className="reviewsList container">
        {testimonials.map((testimonial) => (
          <li key={testimonial.id} className="reviewItem">
            <figure className="reviewFigure">
              <blockquote className="reviewQuote">
                <p>{testimonial.description}</p>
              </blockquote>
              <figcaption className="reviewAuthor">
                {testimonial.name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
