"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = ["home", "about", "interests", "portfolio", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-38% 0px -38% 0px", threshold: [0, 0.1, 0.5, 1] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [closeMenu, menuOpen]);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Основная навигация">
        <a className={activeSection === "home" ? "is-active" : undefined} aria-current={activeSection === "home" ? "location" : undefined} href="#home">Главная</a>
        <a className={activeSection === "about" ? "is-active" : undefined} aria-current={activeSection === "about" ? "location" : undefined} href="#about">Обо мне</a>
        <a className={activeSection === "interests" ? "is-active" : undefined} aria-current={activeSection === "interests" ? "location" : undefined} href="#interests">Интересы</a>
        <a className={activeSection === "portfolio" ? "is-active" : undefined} aria-current={activeSection === "portfolio" ? "location" : undefined} href="#portfolio">Портфолио</a>
      </nav>

      <button
        ref={menuButtonRef}
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span>{menuOpen ? "ЗАКРЫТЬ" : "МЕНЮ"}</span>
        <span className="menu-toggle__icon" aria-hidden="true">{menuOpen ? "×" : "+"}</span>
      </button>
      <nav
        className={`mobile-nav${menuOpen ? " mobile-nav--open" : ""}`}
        id="mobile-navigation"
        aria-label="Мобильная навигация"
        aria-hidden={!menuOpen}
      >
        <a className={activeSection === "home" ? "is-active" : undefined} aria-current={activeSection === "home" ? "location" : undefined} href="#home" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>Главная</a>
        <a className={activeSection === "about" ? "is-active" : undefined} aria-current={activeSection === "about" ? "location" : undefined} href="#about" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>Обо мне</a>
        <a className={activeSection === "interests" ? "is-active" : undefined} aria-current={activeSection === "interests" ? "location" : undefined} href="#interests" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>Интересы</a>
        <a className={activeSection === "portfolio" ? "is-active" : undefined} aria-current={activeSection === "portfolio" ? "location" : undefined} href="#portfolio" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>Портфолио</a>
      </nav>

      <a className="header-contact" href="mailto:veshtemov37@gmail.com">
        Написать <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
