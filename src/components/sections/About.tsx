"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const codeLines = [
  { number: "01", text: "export function PersonalSpace() {" },
  { number: "02", text: "  return (" },
  { number: "03", text: "    <main>" },
  { number: "04", text: "      <Name>Виталий</Name>" },
  { number: "05", text: "      <Work>Web development</Work>" },
  { number: "06", text: "    </main>" },
  { number: "07", text: "  );" },
  { number: "08", text: "}" },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reducedMotion) return;

      const hero = document.getElementById("home");
      if (hero) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: hero,
              start: "bottom bottom",
              end: "bottom top",
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            section,
            { y: window.innerHeight, scale: 1 },
            { y: 0, scale: 1, ease: "none" },
          );
      }

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 74%",
            toggleActions: "play none none reverse",
          },
        })
        .fromTo(
          "[data-about-meta]",
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
          },
        )
        .fromTo(
          "[data-about-heading]",
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.95,
            stagger: 0.08,
            ease: "power4.out",
          },
          0.12,
        )
        .fromTo(
          "[data-about-copy]",
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.32,
        );

      gsap.fromTo(
        "[data-code-window]",
        { clipPath: "inset(100% 0 0 0)", y: 30 },
        {
          clipPath: "inset(0% 0 0 0)",
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-code-window]",
            start: "top 78%",
            end: "top 42%",
            scrub: 0.75,
          },
        },
      );

      gsap.fromTo(
        "[data-code-line]",
        { autoAlpha: 0.08, x: -10 },
        {
          autoAlpha: 1,
          x: 0,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-code-window]",
            start: "top 72%",
            end: "bottom 62%",
            scrub: 0.7,
          },
        },
      );

      gsap.fromTo(
        "[data-about-photo]",
        { clipPath: "inset(12% 12% 12% 12%)", y: 38 },
        {
          clipPath: "inset(0% 0 0 0)",
          y: 0,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-about-photo]",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      className="about-v2"
      id="about"
      ref={sectionRef}
      aria-labelledby="about-title"
    >
      <div className="about-v2__meta" data-about-meta>
        <span>02 — обо мне</span>
        <span>разработка / практика</span>
      </div>

      <div className="about-v2__heading">
        <h2 id="about-title">
          <span>
            <span data-about-heading>Чем я занимаюсь?</span>
          </span>
          <span>
            <span data-about-heading>Мои интересы</span>
          </span>
        </h2>
      </div>

      <div className="about-v2__content">
        <div className="about-v2__story">
          <p data-about-copy>
            Я занимаюсь разработкой интерактивных веб-сайтов. Мне важно
            продумывать не только внешний вид, но и то, как человек проходит по
            интерфейсу и взаимодействует с ним.
          </p>
          <p data-about-copy>
            Участвовал в коммерческой разработке веб-ресурса и продолжаю
            развивать новыки процесса создания продукта.
          </p>
          <a className="about-v2__link" href="#skills" data-about-copy>
            <span>К профессиональным навыкам</span>
            <span aria-hidden="true">↘</span>
          </a>
        </div>

        <div className="about-v2__code" data-code-window>
          <div className="code-window__bar">
            <div>
              <span />
              <span />
              <span />
            </div>
            <span>AboutMe.tsx</span>
            <span>TSX</span>
          </div>
          <div
            className="code-window__body"
            aria-label="Анимируемый фрагмент кода"
          >
            {codeLines.map((line) => (
              <div
                className="code-window__line"
                data-code-line
                key={line.number}
              >
                <span className="code-window__number">{line.number}</span>
                <code>{line.text}</code>
              </div>
            ))}
            <span className="code-window__cursor" aria-hidden="true" />
          </div>
        </div>
      </div>

      <figure className="about-v2__photo" data-about-photo>
        <div>
          <Image
            src="/images/experience/practice-1.png"
            alt="Практика в процессе разработки"
            fill
            sizes="(max-width: 760px) 88vw, 46vw"
          />
        </div>
        <figcaption>
          <span>Коммерческая разработка</span>
        </figcaption>
      </figure>
    </section>
  );
}
