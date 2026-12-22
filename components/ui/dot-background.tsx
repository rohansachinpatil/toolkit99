import { useEffect, useRef } from "react";

export default function DotBackground() {
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = field.current!;
    let frame = 0,
      x = 0,
      y = 0;
    function move(event: PointerEvent) {
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        node.style.setProperty("--x", x + "px");
        node.style.setProperty("--y", y + "px");
        node.dataset.active = "true";
      });
    }
    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      delete node.dataset.active;
    }
    function release(event: PointerEvent) {
      if (event.pointerType !== "mouse") hide();
    }
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    window.addEventListener("pointermove", move, options);
    window.addEventListener("pointerdown", move, options);
    window.addEventListener("pointerup", release, options);
    window.addEventListener("pointercancel", hide, options);
    document.documentElement.addEventListener("pointerleave", hide, options);
    window.addEventListener("blur", hide, options);
    return () => {
      events.abort();
      hide();
    };
  }, []);
  return <div className="dot-field" ref={field} aria-hidden="true" />;
}
