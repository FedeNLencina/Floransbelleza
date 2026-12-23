import { useEffect } from "react";
import { useLocation } from "react-router-dom";

type AosGlobal = { refresh: () => void; refreshHard: () => void };

/**
 * AOS se inicializa en index.html, antes de que React dibuje la página, así que
 * no ve los elementos con data-aos de cada ruta. Lo hacemos buscarlos de nuevo
 * en cada cambio de página y recalcular posiciones cuando cambia el alto
 * (por ejemplo, cuando llegan las fotos de Firebase). Sin esto, las secciones
 * animadas quedan invisibles (opacidad 0).
 */
export function useAosRefresh() {
  const { pathname } = useLocation();

  useEffect(() => {
    const aos = (window as unknown as { AOS?: AosGlobal }).AOS;
    if (!aos) return;

    const frame = requestAnimationFrame(() => aos.refreshHard());

    let resizeFrame = 0;
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            cancelAnimationFrame(resizeFrame);
            resizeFrame = requestAnimationFrame(() => aos.refresh());
          })
        : null;
    observer?.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      observer?.disconnect();
    };
  }, [pathname]);
}
