import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let hover = false;
    let rafId = 0;
    let isRunning = false;
    const mousePos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };
    const setX = gsap.quickSetter(cursor, "x", "px");
    const setY = gsap.quickSetter(cursor, "y", "px");

    const loop = () => {
      if (!hover) {
        const dx = mousePos.x - cursorPos.x;
        const dy = mousePos.y - cursorPos.y;
        if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
          cursorPos.x += dx / 6;
          cursorPos.y += dy / 6;
          setX(cursorPos.x);
          setY(cursorPos.y);
          rafId = requestAnimationFrame(loop);
          return;
        }
        cursorPos.x = mousePos.x;
        cursorPos.y = mousePos.y;
        setX(cursorPos.x);
        setY(cursorPos.y);
      }
      isRunning = false;
    };

    const scheduleLoop = () => {
      if (!isRunning && !hover) {
        isRunning = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      scheduleLoop();
    };
    document.addEventListener("mousemove", onMouseMove, { passive: true });

    const cursorItems = Array.from(
      document.querySelectorAll<HTMLElement>("[data-cursor]")
    );
    const onMouseOver = (e: MouseEvent) => {
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();

      if (target.dataset.cursor === "icons") {
        cursor.classList.add("cursor-icons");
        gsap.to(cursor, { x: rect.left, y: rect.top, duration: 0.1 });
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        hover = true;
      }
      if (target.dataset.cursor === "disable") {
        cursor.classList.add("cursor-disable");
      }
    };
    const onMouseOut = () => {
      cursor.classList.remove("cursor-disable", "cursor-icons");
      hover = false;
      scheduleLoop();
    };

    cursorItems.forEach((element) => {
      element.addEventListener("mouseover", onMouseOver);
      element.addEventListener("mouseout", onMouseOut);
    });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      cursorItems.forEach((element) => {
        element.removeEventListener("mouseover", onMouseOver);
        element.removeEventListener("mouseout", onMouseOut);
      });
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
