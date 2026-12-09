import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social");
    if (!social) return;

    const items = Array.from(social.querySelectorAll("span")).map((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement;
      const rect = elem.getBoundingClientRect();
      return {
        elem,
        link,
        rect,
        mouseX: rect.width / 2,
        mouseY: rect.height / 2,
        currentX: rect.width / 2,
        currentY: rect.height / 2,
      };
    });

    let rafId = 0;
    let isRunning = false;

    const updatePositions = () => {
      let needsNextFrame = false;
      for (const item of items) {
        const dx = item.mouseX - item.currentX;
        const dy = item.mouseY - item.currentY;
        if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
          item.currentX += dx * 0.15;
          item.currentY += dy * 0.15;
          item.link.style.setProperty("--siLeft", `${item.currentX}px`);
          item.link.style.setProperty("--siTop", `${item.currentY}px`);
          needsNextFrame = true;
        }
      }
      if (needsNextFrame) {
        rafId = requestAnimationFrame(updatePositions);
      } else {
        isRunning = false;
      }
    };

    const scheduleUpdate = () => {
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(updatePositions);
      }
    };

    const onResize = () => {
      for (const item of items) {
        item.rect = item.elem.getBoundingClientRect();
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      let changed = false;
      for (const item of items) {
        const x = e.clientX - item.rect.left;
        const y = e.clientY - item.rect.top;
        const nextX =
          x < 40 && x > 10 && y < 40 && y > 5 ? x : item.rect.width / 2;
        const nextY =
          x < 40 && x > 10 && y < 40 && y > 5 ? y : item.rect.height / 2;
        if (item.mouseX !== nextX || item.mouseY !== nextY) {
          item.mouseX = nextX;
          item.mouseY = nextY;
          changed = true;
        }
      }
      if (changed) scheduleUpdate();
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);
    scheduleUpdate();

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a href="https://github.com/SatyamBandopadhayay" target="_blank">
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/satyam-bandopadhyay-61a953323?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a href="https://x.com/Bane91834Satyam" target="_blank">
            <FaXTwitter />
          </a>
        </span>
        <span>
          <a href="https://www.instagram.com/satyam666547?avpt=MW9xcHJ5MG0xNmFyZA==" target="_blank">
            <FaInstagram />
          </a>
        </span>
      </div>
      <a className="resume-button" href="#">
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
