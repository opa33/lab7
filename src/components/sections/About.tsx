"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function About() {
  const demoRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sceneTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const busyRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [complete, setComplete] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useGSAP(
    () => {
      const demo = demoRef.current;
      if (!demo) return;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const scene = gsap.timeline({ paused: true });
      sceneTimelineRef.current = scene;
      scene
        .fromTo(
          gridRef.current,
          { x: 0, y: 0, scale: 1, opacity: 1 },
          {
            x: -138,
            y: -50,
            scale: 1.22,
            opacity: 0.72,
            duration: 1,
            ease: "none",
          },
          0,
        )
        .fromTo(
          surfaceRef.current,
          { x: 0, y: 0, rotateY: 0 },
          {
            x: -72,
            y: -27,
            rotateY: reducedMotion ? 0 : -7,
            duration: 1,
            ease: "none",
          },
          0,
        )
        .fromTo(
          cardRef.current,
          { x: 0, y: 0, z: 0 },
          {
            x: 18,
            y: 8,
            z: reducedMotion ? 0 : 34,
            duration: 1,
            ease: "none",
          },
          0,
        )
        .fromTo(
          demo.querySelectorAll(".about-demo__callout-point"),
          {
            scale: 0,
            autoAlpha: 0,
          },
          {
            scale: 1,
            autoAlpha: 1,
            duration: 0.2,
            stagger: 0.12,
            ease: "back.out(2)",
          },
          0.1,
        )
        .fromTo(
          demo.querySelectorAll(".about-demo__callout-copy"),
          {
            clipPath: "inset(0 100% 0 0)",
            autoAlpha: 0,
          },
          {
            clipPath: "inset(0 0% 0 0)",
            autoAlpha: 1,
            duration: 0.28,
            stagger: 0.12,
            ease: "power2.out",
          },
          0.16,
        );
      scene.progress(progress / 100);
      return () => {
        scene.kill();
        sceneTimelineRef.current = null;
      };
    },
    { scope: demoRef },
  );

  const updateProgress = (value: number) => {
    sceneTimelineRef.current?.progress(value / 100);
    setProgress(value);
    setMobileOpen(value >= 50);
  };

  const runDemo = () => {
    if (busyRef.current || complete) return;
    busyRef.current = true;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      setComplete(true);
      busyRef.current = false;
      return;
    }

    const response = gsap.timeline({
      onComplete: () => {
        setComplete(true);
        busyRef.current = false;
      },
    });
    response
      .to(buttonRef.current, {
        scale: 0.94,
        duration: 0.09,
        ease: "power2.out",
      })
      .to(buttonRef.current, { scale: 1, duration: 0.09, ease: "power2.out" });

    if (cardRef.current) {
      response
        .to(cardRef.current, {
          boxShadow: "0 0 0 2px #a7caff, 0 0 25px #77b1ff88",
          duration: 0.14,
        })
        .to(cardRef.current, {
          boxShadow: "0 14px 36px #0006",
          duration: 0.14,
        });
    }
  };

  const resetDemo = () => {
    if (busyRef.current) return;
    setComplete(false);
  };

  return (
    <section className="about-v2" id="about" aria-labelledby="about-title">
      <div className="about-v2__meta">
        <span>02 — Обо мне</span>
      </div>
      <div className="about-v2__heading">
        <h2 id="about-title">
          <span>
            <span data-about-title>Чем я занимаюсь?</span>
          </span>
          <span>
            <span data-about-title>Мои интересы</span>
          </span>
        </h2>
        <p data-about-copy>
          Для меня разработка — это сочетание логики, творчества и постоянного
          развития.
        </p>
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
            развивать навыки процесса создания продукта.
          </p>
          <a className="about-v2__link" href="#skills" data-about-copy>
            <span>К профессиональным навыкам</span>
            <span aria-hidden="true">↘</span>
          </a>
        </div>

        <div className="about-demo" data-about-demo ref={demoRef}>
          <header className="about-demo__header">
            <div className="about-demo__lights" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <h3>Интерфейс в разрезе</h3>
            <span className="about-demo__counter">ИНТЕРАКТИВНОЕ ДЕМО</span>
          </header>
          <div
            className="about-demo__scene"
            aria-label="Интерактивная схема слоёв карточки"
          >
            <div
              className="about-demo__grid-layer"
              ref={gridRef}
              aria-hidden="true"
            />
            <div
              className="about-demo__surface-layer"
              ref={surfaceRef}
              aria-hidden="true"
            >
              <span className="surface-line surface-line--one" />
              <span className="surface-line surface-line--two" />
              <span className="surface-line surface-line--three" />
            </div>
            <div className="about-demo__card-layer" ref={cardRef}>
              <article className="about-demo__preview">
                <div className="about-demo__preview-meta">
                  <span>МИНИ-ПРОЕКТ / 01</span>
                  <span>V.01</span>
                </div>
                <h4>От идеи к клику</h4>
                <p>Нажмите, чтобы увидеть отклик.</p>
                <div className="about-demo__action-row">
                  <button
                    className={`about-demo__button${complete ? " is-complete" : ""}`}
                    onClick={runDemo}
                    ref={buttonRef}
                    type="button"
                    aria-disabled={complete}
                  >
                    {complete ? "Готово ✓" : "Запустить демо"}
                    {!complete && <span aria-hidden="true">→</span>}
                  </button>
                  {complete && (
                    <>
                      <span className="about-demo__feedback" role="status">
                        Действие выполнено
                      </span>
                      <button
                        className="about-demo__retry"
                        onClick={resetDemo}
                        type="button"
                      >
                        Повторить
                      </button>
                    </>
                  )}
                </div>
              </article>
            </div>
            <div className="about-demo__callouts" aria-hidden="true">
              <div className="about-demo__callout">
                <span className="about-demo__callout-point" />
                <b className="about-demo__callout-copy">Сетка и разметка</b>
              </div>
              <div className="about-demo__callout">
                <span className="about-demo__callout-point" />
                <b className="about-demo__callout-copy">Цвет и поверхность</b>
              </div>
              <div className="about-demo__callout">
                <span className="about-demo__callout-point" />
                <b className="about-demo__callout-copy">Кнопка и отклик</b>
              </div>
            </div>
          </div>
          <div
            className="about-demo__mobile-callouts"
            aria-label="Слои карточки"
          >
            <div className="about-demo__callout">
              <span className="about-demo__callout-point" />
              <b className="about-demo__callout-copy">Сетка и разметка</b>
            </div>
            <div className="about-demo__callout">
              <span className="about-demo__callout-point" />
              <b className="about-demo__callout-copy">Цвет и поверхность</b>
            </div>
            <div className="about-demo__callout">
              <span className="about-demo__callout-point" />
              <b className="about-demo__callout-copy">Кнопка и отклик</b>
            </div>
          </div>
          <div className="about-demo__controls">
            <div className="about-demo__control-label">
              <strong>Разбор слоёв</strong>
              <span>Перетащите ползунок</span>
            </div>
            <div className="about-demo__range-wrap">
              <div className="about-demo__range-captions">
                <span>СОБРАНО</span>
                <span>РАЗОБРАНО</span>
              </div>
              <input
                aria-label="Положение слоёв"
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(event) => updateProgress(Number(event.target.value))}
              />
            </div>
            <output className="about-demo__value" aria-live="off">
              {progress}%
            </output>
            <button
              className="about-demo__mobile-toggle"
              type="button"
              onClick={() => updateProgress(mobileOpen ? 0 : 100)}
            >
              {mobileOpen ? "Собрать" : "Разобрать"}
            </button>
          </div>
        </div>
      </div>
      <div className="about-v2__footer-line" aria-hidden="true" />
    </section>
  );
}
