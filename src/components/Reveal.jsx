import { useLayoutEffect, useRef, useState } from "react";
import { useHydrated } from "../lib/useHydrated";

/**
 * Animates its content in when it scrolls into view (styles: [data-reveal] in index.css).
 * The static HTML is always visible; only JavaScript hides content that is still off screen.
 *
 * load:   already on screen when the page opens, so animate straight away (CSS only)
 * repeat: animate again each time it comes back into view
 */
export default function Reveal({ as: Tag = "div", from = "up", delay = 0, load = false, repeat = false, style, children, ...props }) {
  const ref = useRef(null);
  // False only for prerendered content being hydrated, which the visitor may already be reading.
  const [fresh] = useState(useHydrated());

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el.dataset.reveal && (fresh || el.getBoundingClientRect().top >= window.innerHeight)) el.dataset.reveal = "hidden";

    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (el.dataset.reveal === "hidden") el.dataset.reveal = "shown";
        if (!repeat) obs.disconnect();
      } else if (repeat) {
        el.dataset.reveal = "hidden";
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [fresh, repeat]);

  return (
    <Tag ref={ref} data-reveal={load ? "shown" : undefined} data-from={from} style={delay ? { ...style, "--delay": `${delay}s` } : style} {...props}>
      {children}
    </Tag>
  );
}
