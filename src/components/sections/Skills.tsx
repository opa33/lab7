"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const skillGroups = [
  {
    name: "Frontend",
    skills: [
      { name: "HTML", description: "Структура и семантика страниц." },
      { name: "CSS", description: "Стилизация и адаптивные интерфейсы." },
      { name: "JavaScript", description: "Интерактивная логика веб-страниц." },
      { name: "TypeScript", description: "Типизация JavaScript-приложений." },
      { name: "React", description: "Создание интерфейсов из компонентов." },
      { name: "Next.js", description: "Фреймворк для приложений на React." },
    ],
  },
  {
    name: "Styling",
    skills: [
      { name: "Tailwind CSS", description: "Стилизация через utility-классы." },
      { name: "CSS Modules", description: "Локальные стили для компонентов." },
    ],
  },
  {
    name: "Design",
    skills: [
      { name: "Figma", description: "Макеты и прототипы интерфейсов." },
      { name: "UI/UX", description: "Структура и удобство взаимодействия." },
      {
        name: "Responsive Design",
        description: "Адаптация интерфейса к разным экранам.",
      },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", description: "Контроль версий проекта." },
      { name: "GitHub", description: "Хранение кода и совместная работа." },
      { name: "VS Code", description: "Редактор для разработки." },
    ],
  },
  {
    name: "Additional",
    skills: [
      { name: "MongoDB", description: "Документная база данных." },
      { name: "Three.js", description: "Создание 3D-графики в браузере." },
    ],
  },
];

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const categoryRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeGroup = skillGroups[activeIndex];

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        "[data-skills-meta]",
        { autoAlpha: 0, y: 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        "[data-skills-heading]",
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-skills-heading]",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: "[data-skills-layout]",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        })
        .fromTo(
          "[data-skills-category]",
          { autoAlpha: 0, x: -18 },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.07,
            ease: "power3.out",
          },
        )
        .fromTo(
          "[data-skills-panel]",
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
          },
          0.12,
        );
    },
    { scope: sectionRef },
  );

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        "[data-skill-item]",
        { autoAlpha: 0, y: 12, scale: 0.98 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-skills-panel]",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [activeIndex], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      const card = section?.querySelector<HTMLElement>("[data-skills-card]");
      const previousSection = section?.previousElementSibling;
      const nextSection = section?.nextElementSibling;

      if (!section || !card || !(previousSection instanceof HTMLElement)) return;

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            card,
            { xPercent: 100 },
            {
              xPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "top top",
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            },
          );

          gsap.fromTo(
            previousSection,
            { filter: "blur(0px) brightness(1)" },
            {
              filter: "blur(4px) brightness(0.4)",
              ease: "none",
              scrollTrigger: {
                trigger: previousSection,
                start: "bottom bottom",
                endTrigger: section,
                end: "top top",
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            },
          );

          ScrollTrigger.create({
            trigger: previousSection,
            start: "bottom bottom",
            endTrigger: nextSection ?? section,
            end: "top top",
            pin: previousSection,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });
        },
      );

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  const handleCategoryKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    let nextIndex: number | undefined;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (activeIndex + 1) % skillGroups.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (activeIndex - 1 + skillGroups.length) % skillGroups.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = skillGroups.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    categoryRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      className="skills-v3"
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-title"
    >
      <div className="skills-v3__inner" data-skills-card>
        <div className="skills-v3__meta" data-skills-meta>
          <span>03</span>
          <span aria-hidden="true">/</span>
          <span>навыки</span>
        </div>

        <header className="skills-v3__heading" data-skills-heading>
          <h2 id="skills-title">
            Мои профессиональные
            <span>навыки:</span>
          </h2>
          <p>Выбери категорию, чтобы посмотреть технологии и инструменты.</p>
        </header>

        <div className="skills-v3__layout" data-skills-layout>
          <div className="skills-v3__categories">
            <div className="skills-v3__categories-label">
              <span>категории</span>
              <span>/</span>
              <span>{String(skillGroups.length).padStart(2, "0")}</span>
            </div>
            <div
              className="skills-v3__category-list"
              role="tablist"
              aria-label="Категории навыков"
              aria-orientation="vertical"
            >
              {skillGroups.map((group, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    className={`skills-v3__category${isActive ? " is-active" : ""}`}
                    data-skills-category
                    id={`skills-tab-${index}`}
                    key={group.name}
                    ref={(element) => {
                      categoryRefs.current[index] = element;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="skills-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={handleCategoryKeyDown}
                  >
                    <span className="skills-v3__category-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{group.name}</span>
                    <span className="skills-v3__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="skills-v3__panel"
            data-skills-panel
            id="skills-panel"
            role="tabpanel"
            aria-labelledby={`skills-tab-${activeIndex}`}
            tabIndex={0}
          >
            <div className="skills-v3__panel-label">
              <span>активная категория</span>
              <span>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(skillGroups.length).padStart(2, "0")}
              </span>
            </div>
            <h3 className="skills-v3__panel-title">{activeGroup.name}</h3>
            <div className="skills-v3__items">
              {activeGroup.skills.map((skill, index) => {
                const descriptionId = `skill-description-${activeIndex}-${index}`;

                return (
                  <div
                    className="skills-v3__technology"
                    data-skill-item
                    key={skill.name}
                    tabIndex={0}
                    aria-describedby={descriptionId}
                  >
                    <span className="skills-v3__technology-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="skills-v3__technology-name">
                      {skill.name}
                    </span>
                    <span
                      className="skills-v3__technology-description"
                      id={descriptionId}
                    >
                      {skill.description}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="skills-v3__footer-line" aria-hidden="true" />
      </div>
    </section>
  );
}
