import React, { useEffect, useRef, useState } from "react";
import "animate.css";
import { Loader } from "@components/loader/Loader";
import { Title } from "@components/commons/Title/Title";
import "./instagramFeed.css";

interface InstagramFeedProps {
  isContactPath?: boolean;
}

// Tiempo que le damos a Elfsight para dibujar el feed una vez que la sección
// está a la vista (el widget carga de forma diferida).
const FEED_TIMEOUT_MS = 10000;

export function InstagramFeed({ isContactPath }: InstagramFeedProps) {
  const [loading, setLoading] = useState<boolean>(true);
  const [feedFailed, setFeedFailed] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  // Si el widget no aparece (bloqueador, error de Elfsight), escondemos el
  // marco vacío y queda solo el link a la cuenta.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof IntersectionObserver === "undefined") return;
    let timer: number | undefined;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      timer = window.setTimeout(() => {
        if (!frame.querySelector(".eapps-instagram-feed-posts-item")) {
          setFeedFailed(true);
        }
      }, FEED_TIMEOUT_MS);
    });
    observer.observe(frame);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [loading]);

  useEffect(() => {
    const observerCallback = (mutationsList: any) => {
      for (let mutation of mutationsList) {
        if (mutation.type === "childList") {
          mutation.addedNodes.forEach((node: any) => {
            if (node.nodeType === 1) {
              // Solo el título del widget: el nuestro tiene el mismo texto.
              const isOwnTitle =
                node.id === "instagramTitle" ||
                Boolean(node.querySelector?.("#instagramTitle"));
              if (
                !isOwnTitle &&
                node.textContent.trim() === "Seguinos en Instagram"
              ) {
                // El título lo ponemos nosotras, con la tipografía de la marca.
                const divTitleContainer = node.querySelector("div");
                if (divTitleContainer) divTitleContainer.style.display = "none";
              }
              if (node.classList.contains("eapps-widget-toolbar")) {
                node.parentNode?.removeChild(node);
              }
              if (node.textContent?.trim() === "Free Instagram Feed widget" || 
                  node.textContent?.toLowerCase().includes("feed instagram") || 
                  node.textContent?.toLowerCase().includes("instagram feed")) {
                if (node.tagName === 'A') {
                  node.style.display = 'none';
                }
              }
              // Also check inside the node for 'a' tags
              if (node.querySelectorAll) {
                const aTags = node.querySelectorAll("a");
                aTags.forEach((a: any) => {
                  const text = a.textContent?.toLowerCase() || "";
                  if (text.includes("feed instagram") || text.includes("instagram feed") || text.includes("widget")) {
                    a.style.display = "none";
                  }
                });
              }
            }
          });
        }
      }
    };

    const observer = new MutationObserver(observerCallback);

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
    setLoading(false);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {loading && <Loader />}
      {!isContactPath && !loading && (
        <section className="instagramSection" aria-labelledby="instagramTitle">
          <Title titleText="Seguinos en Instagram" id="instagramTitle" />
          <div className="instagramFrame" ref={frameRef} hidden={feedFailed}>
            <div
              className="elfsight-app-2a936f9d-ea35-4533-807a-a4d7280cd216 instaLayout"
              data-elfsight-app-lazy
            ></div>
          </div>
          <p className="instagramMore">
            <a
              href="https://www.instagram.com/floransbelleza/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {feedFailed
                ? "Mirá nuestros últimos trabajos en @floransbelleza"
                : "Ver más en @floransbelleza"}
            </a>
          </p>
        </section>
      )}
      {isContactPath && !loading && (
        <div
          className="elfsight-app-2a936f9d-ea35-4533-807a-a4d7280cd216 instaLayout animate__animated animate__fadeInLeft"
          data-elfsight-app-lazy
        ></div>
      )}
    </>
  );
}
