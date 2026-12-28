"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const cursorMediaQuery = "(hover: hover) and (pointer: fine)";

function subscribeToPointerCapability(callback: () => void) {
  const media = window.matchMedia(cursorMediaQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function hasFineHoverPointer() {
  return window.matchMedia(cursorMediaQuery).matches;
}

export default function EditorialCursor() {
  const ready = useSyncExternalStore(subscribeToPointerCapability, hasFineHoverPointer, () => false);
  const cursorRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!ready) return;
    const node = cursorRef.current;
    if (!node) return;

    const root = document.documentElement;
    let visible = false;

    const show = () => {
      if (visible) return;
      visible = true;
      node.classList.add("is-visible");
      root.classList.add("has-editorial-cursor");
    };

    const hide = () => {
      visible = false;
      node.classList.remove("is-visible", "is-active", "is-pressed");
      root.classList.remove("has-editorial-cursor");
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      node.style.setProperty("--cursor-x", `${event.clientX}px`);
      node.style.setProperty("--cursor-y", `${event.clientY}px`);
      show();
      const target = event.target;
      node.classList.toggle(
        "is-active",
        target instanceof Element && Boolean(target.closest("a, button, [role='button'], [data-cursor], video[controls]")),
      );
    };

    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      node.classList.add("is-pressed");
    };

    const up = () => {
      node.classList.remove("is-pressed");
    };

    const onBlur = () => hide();

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    document.addEventListener("mouseleave", hide);
    window.addEventListener("blur", onBlur);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("mouseleave", hide);
      window.removeEventListener("blur", onBlur);
      hide();
    };
  }, [ready]);

  if (!ready) return null;
  return createPortal(<span ref={cursorRef} className="editorial-cursor" aria-hidden="true" />, document.body);
}
