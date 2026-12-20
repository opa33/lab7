"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const photos = [
  {
    src: "/images/gallery/gallary-1.jpg",
    alt: "1",
    category: "Работа",
    sizes: "(max-width: 760px) 88vw, (max-width: 1400px) 38vw, 512px",
  },
  {
    src: "/images/gallery/gallary-2.png",
    alt: "2",
    category: "Практика и команда",
    sizes: "(max-width: 760px) 88vw, (max-width: 1400px) 48vw, 672px",
  },
  {
    src: "/images/gallery/gallary-3.png",
    alt: "3",
    category: "Работа и учеба",
    sizes: "(max-width: 760px) 88vw, (max-width: 1400px) 32vw, 448px",
  },
];

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const isOpen = activeIndex !== null;
  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  const closeLightbox = useCallback(() => {
    if (closeTimerRef.current !== null) return;

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setIsClosing(false);
      triggerRef.current?.focus();
      setActiveIndex(null);
    }, 240);
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      const track = trackRef.current;
      const previousSection = section?.previousElementSibling;
      const viewport =
        section?.querySelector<HTMLElement>(".gallery__viewport");

      if (!section || !stage || !track || !viewport) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const items = Array.from(
        section.querySelectorAll<HTMLElement>("[data-gallery-item]"),
      );
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (previousSection instanceof HTMLElement) {
            const overlapTrigger = {
              trigger: previousSection,
              start: "bottom bottom",
              endTrigger: section,
              end: "top top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            };

            ScrollTrigger.create({
              ...overlapTrigger,
              pin: previousSection,
              pinSpacing: false,
              anticipatePin: 1,
            });

            gsap.fromTo(
              previousSection,
              { filter: "blur(0px) brightness(1)" },
              {
                filter: "blur(6px) brightness(0.35)",
                ease: "none",
                scrollTrigger: overlapTrigger,
              },
            );
          }

          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - viewport.clientWidth);

          gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${getScrollDistance()}`,
              pin: stage,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        },
      );

      gsap.fromTo(
        items,
        { autoAlpha: 0, clipPath: "inset(8% 5%)", scale: 0.97 },
        {
          autoAlpha: 1,
          clipPath: "inset(0% 0%)",
          scale: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        },
      );

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((index) =>
          index === null ? null : (index + 1) % photos.length,
        );
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((index) =>
          index === null ? null : (index - 1 + photos.length) % photos.length,
        );
      } else if (event.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>(
          "button:not(:disabled)",
        );
        if (!buttons?.length) return;

        const firstButton = buttons[0];
        const lastButton = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === firstButton) {
          event.preventDefault();
          lastButton.focus();
        } else if (!event.shiftKey && document.activeElement === lastButton) {
          event.preventDefault();
          firstButton.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);

      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }

      if (dialog?.contains(document.activeElement)) {
        triggerRef.current?.focus();
      }
    };
  }, [isOpen, closeLightbox]);

  const showPrevious = () => {
    setActiveIndex((index) =>
      index === null ? null : (index - 1 + photos.length) % photos.length,
    );
  };

  const showNext = () => {
    setActiveIndex((index) =>
      index === null ? null : (index + 1) % photos.length,
    );
  };

  return (
    <section
      className="gallery"
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-title"
    >
      <div className="gallery__stage" ref={stageRef}>
        <div className="gallery__inner">
          <div className="gallery__meta">
            <span>
              <span>05</span>
              <span aria-hidden="true">/</span>
              <span>галлерея</span>
            </span>
            <span>моменты вне экрана</span>
          </div>

          <header className="gallery__heading">
            <div>
              <h2 className="gallery-heading" id="gallery-title">
                <em>Галлерея</em>
              </h2>
              <p>Учеба, рабочие будни и моменты.</p>
            </div>
            <span className="gallery__hint">
              Листайте, чтобы исследовать
              <span aria-hidden="true"> ↓</span>
            </span>
          </header>

          <div
            aria-label="Личная фотогалерея"
            className="gallery__viewport"
            role="region"
          >
            <div className="gallery-grid" ref={trackRef}>
              {photos.map((photo, index) => (
                <button
                  aria-haspopup="dialog"
                  aria-label={`Открыть фото`}
                  className={`gallery-item gallery-item--${index + 1}`}
                  data-gallery-item
                  key={photo.src}
                  onClick={(event) => {
                    if (closeTimerRef.current !== null) {
                      window.clearTimeout(closeTimerRef.current);
                      closeTimerRef.current = null;
                    }

                    triggerRef.current = event.currentTarget;
                    setIsClosing(false);
                    setActiveIndex(index);
                  }}
                  type="button"
                >
                  <Image
                    alt=""
                    fill
                    aria-hidden="true"
                    className="gallery-item__backdrop"
                    quality={75}
                    sizes={photo.sizes}
                    src={photo.src}
                  />
                  <Image
                    alt={photo.alt}
                    className="gallery-item__foreground"
                    fill
                    quality={75}
                    sizes={photo.sizes}
                    src={photo.src}
                  />
                  <span className="gallery-item__caption">
                    <span className="gallery-item__category">
                      {photo.category}
                    </span>
                  </span>
                  <span className="gallery-item__open" aria-hidden="true">
                    ↗
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="gallery__footer" aria-hidden="true">
            <span> Галлерея</span>
          </div>
        </div>
      </div>

      {activePhoto && (
        <div
          aria-modal="true"
          className={`lightbox${isClosing ? " is-closing" : ""}`}
          data-lenis-prevent
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
          ref={dialogRef}
          role="dialog"
        >
          <Image
            alt=""
            aria-hidden="true"
            className="lightbox-backdrop"
            fill
            quality={75}
            sizes="100vw"
            src={activePhoto.src}
          />
          <button
            aria-label="Закрыть галерею"
            className="lightbox-close"
            onClick={closeLightbox}
            ref={closeButtonRef}
            type="button"
          >
            ×
          </button>
          <button
            aria-label="Предыдущее фото"
            className="lightbox-nav lightbox-nav--prev"
            onClick={showPrevious}
            type="button"
          >
            ←
          </button>
          <div className="lightbox-content">
            <div className="lightbox-image">
              <Image
                alt={activePhoto.alt}
                className="lightbox-foreground"
                fill
                quality={75}
                sizes="(max-width: 760px) 100vw, 86vw"
                src={activePhoto.src}
              />
            </div>
            <div className="lightbox-caption">
              <div>
                <span>{activePhoto.category}</span>
              </div>
              <span className="lightbox-label">
                {String((activeIndex ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
            </div>
          </div>
          <button
            aria-label="Следующее фото"
            className="lightbox-nav lightbox-nav--next"
            onClick={showNext}
            type="button"
          >
            →
          </button>
        </div>
      )}
    </section>
  );
}
