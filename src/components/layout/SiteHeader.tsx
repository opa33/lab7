"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "home", label: "Главная" },
  { id: "about", label: "Обо мне" },
  { id: "skills", label: "Навыки" },
  { id: "projects", label: "Портфолио" },
  { id: "gallery", label: "Галерея" },
];

export function SiteHeader() {
  const [activeId, setActiveId] = useState(sections[0].id);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.4;
        let currentId = sections[0].id;

        for (const section of sections) {
          const element = document.getElementById(section.id);
          if (element && element.getBoundingClientRect().top <= marker) {
            currentId = section.id;
          }
        }

        const contactSection = document.getElementById("contact");
        if (
          contactSection &&
          contactSection.getBoundingClientRect().top <= marker
        ) {
          currentId = "contact";
        }

        setActiveId((previousId) =>
          previousId === currentId ? previousId : currentId,
        );
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <nav className="side-nav" aria-label="Навигация по разделам">
      <span className="side-nav__line" aria-hidden="true" />
      {sections.map((section, index) => {
        const isActive = activeId === section.id;

        return (
          <a
            className={isActive ? "is-active" : undefined}
            href={`#${section.id}`}
            key={section.id}
            aria-label={`${String(index + 1).padStart(2, "0")}. ${section.label}`}
            aria-current={isActive ? "location" : undefined}
          >
            <span className="side-nav__number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="side-nav__label" aria-hidden="true">
              {section.label}
            </span>
          </a>
        );
      })}
      <a
        className={`side-nav__contact${activeId === "contact" ? " is-active" : ""}`}
        href="#contact"
        aria-current={activeId === "contact" ? "location" : undefined}
      >
        <span>Связаться</span>
        <span aria-hidden="true">↘</span>
      </a>
    </nav>
  );
}
