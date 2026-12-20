"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const technologies = ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"];
const courseUrl = "https://flutter-course-chi.vercel.app/";

const designProjects = [
  {
    number: "02",
    id: "202874001",
    title: "Дизайн-проект 02",
    href: "https://www.behance.net/embed/project/202874001?ilo0=1",
    tone: "blue",
  },
  {
    number: "03",
    id: "196468223",
    title: "Дизайн-проект 03",
    href: "https://www.behance.net/embed/project/196468223?ilo0=1",
    tone: "violet",
  },
];

function ProjectWebsitePreview() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const Observer = window.IntersectionObserver;
    if (typeof Observer !== "function") {
      const frame = window.requestAnimationFrame(() => setShouldLoad(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new Observer(
      (entries, currentObserver) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          currentObserver.disconnect();
        }
      },
      { rootMargin: "180px 0px" },
    );

    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="projects-v1__browser-viewport"
      data-project-browser
      ref={viewportRef}
    >
      <Image
        className={`projects-v1__screenshot${isLoaded ? " is-hidden" : ""}`}
        data-project-screenshot
        src="/images/projects/course-1.png"
        alt={isLoaded ? "" : "Обложка сайта Flutter Курс"}
        aria-hidden={isLoaded}
        fill
        sizes="(max-width: 760px) 90vw, 58vw"
      />
      {shouldLoad && (
        <iframe
          className={`projects-v1__embed${isLoaded ? " is-loaded" : ""}`}
          src={courseUrl}
          title="Интерактивный сайт Flutter Курс"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setIsLoaded(true)}
        />
      )}
      {!isLoaded && (
        <span className="projects-v1__preview-status" role="status">
          {shouldLoad
            ? "Подключаем интерактивный сайт"
            : "Сайт загрузится при прокрутке"}
        </span>
      )}
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const previousSection = section?.previousElementSibling;
      const previousCard =
        previousSection?.querySelector<HTMLElement>(".skills-v3__inner");
      const content = section?.querySelector<HTMLElement>(
        ".projects-v1__inner",
      );
      const screenshot = section?.querySelector<HTMLElement>(
        "[data-project-screenshot]",
      );

      if (!section || !content) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            content,
            { y: 72 },
            {
              y: 0,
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

          if (previousSection instanceof HTMLElement) {
            ScrollTrigger.create({
              trigger: previousSection,
              start: "bottom bottom",
              endTrigger: section,
              end: "top top",
              pin: previousSection,
              pinSpacing: false,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            });
          }

          if (previousCard) {
            gsap.fromTo(
              previousCard,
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
          }
        },
      );

      gsap.fromTo(
        "[data-project-meta]",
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
        "[data-project-reveal]",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-project-featured]",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        },
      );

      if (screenshot) {
        gsap.fromTo(
          screenshot,
          { yPercent: 3, scale: 1.06 },
          {
            yPercent: -3,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-project-browser]",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      }

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      className="projects-v1"
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-title"
    >
      <div className="projects-v1__inner">
        <div className="projects-v1__meta" data-project-meta>
          <span>
            <span>04</span>
            <span aria-hidden="true">/</span>
            <span>портфолио</span>
          </span>
          <span>разработка / дизайн</span>
        </div>

        <header className="projects-v1__heading" data-project-meta>
          <h2 id="projects-title">
            Портфолио <span>работ</span>
          </h2>
          <p>Дипломный веб-проект и два дизайн-кейса на Behance.</p>
        </header>

        <div className="projects-v1__featured" data-project-featured>
          <div className="projects-v1__featured-meta">
            <span>
              01 <i aria-hidden="true">/</i> дипломный проект
            </span>
            <span>web-платформа</span>
          </div>

          <div className="projects-v1__featured-main">
            <div className="projects-v1__copy" data-project-reveal>
              <span className="projects-v1__eyebrow">Flutter / обучение</span>
              <h3>Flutter Курс</h3>
              <p>
                Интерактивный курс по разработке мобильных приложений для iOS и
                Android: уроки, практические задания и справочник.
              </p>

              <div
                className="projects-v1__tags"
                aria-label="Технологии проекта"
              >
                {technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="projects-v1__links">
                <a
                  className="projects-v1__button projects-v1__button--primary"
                  href={courseUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Перейти на проект <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="projects-v1__button"
                  href="https://github.com/opa33/flutter-course"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <figure className="projects-v1__preview" data-project-reveal>
              <div className="projects-v1__browser" data-project-browser>
                <div className="projects-v1__browser-bar">
                  <span
                    className="projects-v1__browser-dots"
                    aria-hidden="true"
                  >
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>flutter-course-chi.vercel.app</span>
                  <span aria-hidden="true">↗</span>
                </div>
                <ProjectWebsitePreview />
              </div>
              <figcaption>
                <span>интерактивный сайт / реальная версия</span>
                <span>ленивая загрузка</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="projects-v1__design-heading" data-project-meta>
          <span>
            02—03 <i aria-hidden="true">/</i> дизайн-проекты
          </span>
          <span>Behance</span>
        </div>

        <div className="projects-v1__design-grid">
          {designProjects.map((project) => (
            <article
              className={`projects-v1__design-card projects-v1__design-card--${project.tone}`}
              data-project-reveal
              key={project.id}
            >
              <div className="projects-v1__design-art">
                <div className="projects-v1__design-meta">
                  <span>design case / {project.number}</span>
                  <span>project id · {project.id}</span>
                </div>
                <span className="projects-v1__design-brand">Behance</span>
                <span className="projects-v1__design-number" aria-hidden="true">
                  {project.number}
                </span>
              </div>
              <div className="projects-v1__design-footer">
                <h3>{project.title}</h3>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Открыть ${project.title} на Behance`}
                >
                  BEHANCE <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-v1__footer-line" aria-hidden="true">
          <span>портфолио</span>
        </div>
      </div>
    </section>
  );
}
