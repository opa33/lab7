"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const stage = section.querySelector<HTMLElement>(".hero-v3__stage");

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const intro = section.querySelector<HTMLElement>("[data-hero-intro]");
      const letters = gsap.utils.toArray<HTMLElement>(
        "[data-hero-letter]",
        section,
      );
      const portrait = section.querySelector<HTMLElement>(
        "[data-hero-portrait]",
      );
      const copy = section.querySelector<HTMLElement>("[data-hero-copy]");

      if (reducedMotion) {
        gsap.set(intro, { autoAlpha: 0 });
        gsap.set(portrait, { autoAlpha: 1 });
        gsap.set(copy, { autoAlpha: 1 });
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          letters,
          { y: 28, filter: "blur(10px)", autoAlpha: 0 },
          {
            y: 0,
            filter: "blur(0px)",
            autoAlpha: 1,
            duration: 1,
            stagger: 0.055,
          },
          0.12,
        )
        .fromTo(
          "[data-hero-number]",
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.45 },
          0.5,
        );

      gsap.set(portrait, {
        autoAlpha: 0,
        scale: 1.035,
        filter: "blur(22px) saturate(.52)",
      });
      gsap.set(copy, { autoAlpha: 0, y: 24 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => {
            const transitionDistance = window.innerHeight;
            const animationDistance =
              section.offsetHeight -
                (stage?.offsetHeight ?? window.innerHeight) -
              transitionDistance;

            return `+=${Math.max(animationDistance, 1)}`;
          },
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      letters.forEach((letter, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        timeline.to(
          letter,
          {
            y: -260 - (index % 3) * 45,
            x: direction * (30 + index * 11),
            rotation: direction * (8 + index * 2),
            filter: "blur(16px)",
            autoAlpha: 0,
            ease: "power3.in",
            duration: 0.34,
          },
          0.02 + index * 0.028,
        );
      });

      timeline
        .to(intro, { scale: 0.88, y: -28, ease: "none", duration: 0.28 }, 0.12)
        .to(
          portrait,
          {
            autoAlpha: 1,
            scale: 1,
            filter: "blur(0px) saturate(.62)",
            ease: "power2.out",
            duration: 0.5,
          },
          0.42,
        )
        .to(
          copy,
          { autoAlpha: 1, y: 0, ease: "power3.out", duration: 0.42 },
          0.56,
        );
    },
    { scope: sectionRef },
  );

  const question = ["К", "т", "о", " ", "я", "?"];

  return (
    <section
      className="hero-v3"
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-title"
    >
      <div className="hero-v3__stage">
        <div className="hero-v3__light" aria-hidden="true" />

        <div className="hero-v3__number" data-hero-number aria-label="Сцена 1">
          01
        </div>

        <div className="hero-v3__intro" data-hero-intro>
          <h1 className="hero-v3__question" id="hero-title" aria-label="Кто я?">
            {question.map((letter, index) =>
              letter === " " ? (
                <span
                  className="hero-v3__space"
                  key={`space-${index}`}
                  aria-hidden="true"
                >
                  &nbsp;
                </span>
              ) : (
                <span
                  data-hero-letter
                  key={`${letter}-${index}`}
                  aria-hidden="true"
                >
                  {letter}
                </span>
              ),
            )}
          </h1>
        </div>

        <div className="hero-v3__visual" data-hero-portrait>
          <Image
            className="hero-v3__portrait"
            src="/images/portrait-2.png"
            alt="Виталий"
            fill
            preload
            sizes="(max-width: 760px) 86vw, 44vw"
          />
        </div>

        <div className="hero-v3__copy" data-hero-copy>
          <p className="hero-v3__name">Я Виталий</p>
          <p className="hero-v3__year">мне 22 года.</p>
          <p className="hero-v3__description">
            Создаю интерактивные веб-продукты.
          </p>
        </div>
      </div>
    </section>
  );
}
