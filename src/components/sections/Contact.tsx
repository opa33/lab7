"use client";

import { useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FormStatus = {
  type: "success" | "error";
  message: string;
} | null;

type ContactResponse = {
  success?: boolean;
  error?: string;
};

const contacts = [
  {
    label: "Email",
    value: "veshtemov37@gmail.com",
    href: "mailto:veshtemov37@gmail.com",
  },
  {
    label: "Телефон",
    value: "8 (992) 222-61-36",
    href: "tel:+79922226136",
  },
  {
    label: "Telegram",
    value: "@vitaliik1",
    href: "https://t.me/vitaliik1",
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/opa33",
    href: "https://github.com/opa33",
    external: true,
  },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const panel = panelRef.current;
      const previousSection = section?.previousElementSibling;
      const previousContent =
        previousSection?.querySelector<HTMLElement>(".gallery__inner");
      if (
        !section ||
        !panel ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const media = gsap.matchMedia();
      media.add(
        "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
        () => {
          const reveal = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top top",
              pin: section,
              pinSpacing: false,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          reveal.fromTo(
            panel,
            {
              y: () => -window.innerHeight,
              clipPath: "inset(100% 0 0 0)",
            },
            {
              y: () => -window.innerHeight,
              clipPath: "inset(0% 0 0 0)",
              duration: 1,
              ease: "none",
              onComplete: () =>
                gsap.set([section, panel], {
                  clearProps: "transform,clipPath",
                }),
              onReverseComplete: () =>
                gsap.set([section, panel], {
                  clearProps: "transform,clipPath",
                }),
            },
          );

          if (previousContent) {
            reveal.fromTo(
              previousContent,
              { yPercent: 0 },
              { yPercent: -20, ease: "none" },
              0,
            );
          }

          reveal
            .fromTo(
              "[data-contact-meta]",
              { autoAlpha: 0, y: 14 },
              { autoAlpha: 1, y: 0, duration: 0.25, ease: "power2.out" },
              0.1,
            )
            .fromTo(
              "[data-contact-heading]",
              { yPercent: 110 },
              {
                yPercent: 0,
                duration: 0.4,
                stagger: 0.08,
                ease: "power3.out",
              },
              0.2,
            )
            .fromTo(
              "[data-contact-content]",
              { autoAlpha: 0, y: 24 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.35,
                stagger: 0.08,
                ease: "power2.out",
              },
              0.42,
            );
        },
      );

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });
      const result = (await response.json()) as ContactResponse;

      if (!response.ok || !result.success) {
        setStatus({
          type: "error",
          message:
            result.error ??
            "Не удалось отправить сообщение. Попробуйте ещё раз.",
        });
        return;
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Спасибо! Сообщение отправлено.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      className="contact section-shell"
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-title"
    >
      <div className="contact__panel" ref={panelRef}>
        <div className="contact__inner">
          <div className="contact__meta" data-contact-meta>
            <span>06 / контакты</span>
            <span>Открыт к интересным проектам</span>
          </div>

          <h2 className="contact-title" id="contact-title">
            <span className="contact-title__mask">
              <span data-contact-heading>Давайте</span>
            </span>
            <span className="contact-title__mask">
              <span data-contact-heading>поговорим.</span>
            </span>
          </h2>

          <div className="contact-content">
            <div className="contact-info" data-contact-content>
              <p className="contact-info__intro">
                Есть идея, задача или проект?
              </p>
              <p className="contact-info__intro">
                Напишите мне — обсудим, чем я могу помочь.
              </p>
              <nav className="contact-links" aria-label="Способы связаться">
                {contacts.map((contact, index) => (
                  <a
                    href={contact.href}
                    key={contact.label}
                    target={contact.external ? "_blank" : undefined}
                    rel={contact.external ? "noreferrer" : undefined}
                  >
                    <span className="contact-links__index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="contact-links__label">
                      {contact.label}
                    </span>
                    <strong className="contact-links__value">
                      {contact.value}
                    </strong>
                    <span className="contact-links__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="contact-form-wrap" data-contact-content>
              <div className="contact-form-heading">
                <span>Напишите мне</span>
                <span>Ответ обычно не заставляет себя ждать</span>
              </div>
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>
                  Имя
                  <input
                    autoComplete="name"
                    maxLength={100}
                    name="name"
                    placeholder="Как к вам обращаться?"
                    required
                  />
                </label>
                <label>
                  Email
                  <input
                    autoComplete="email"
                    maxLength={254}
                    name="email"
                    placeholder="you@example.com"
                    required
                    type="email"
                  />
                </label>
                <label>
                  Сообщение
                  <textarea
                    maxLength={5000}
                    minLength={10}
                    name="message"
                    placeholder="Расскажите немного о задаче..."
                    required
                    rows={3}
                  />
                </label>
                <button disabled={isSubmitting} type="submit">
                  <span>
                    {isSubmitting ? "Отправляем..." : "Отправить сообщение"}
                  </span>
                  <span aria-hidden="true">{isSubmitting ? "…" : "↗"}</span>
                </button>
                <p
                  aria-live="polite"
                  className={`form-status${status ? ` form-status--${status.type}` : ""}`}
                  role={status?.type === "error" ? "alert" : "status"}
                >
                  {status?.message ?? ""}
                </p>
              </form>
            </div>
          </div>

          <div className="contact__bottom" aria-hidden="true">
            <span>Буду рад знакомству&nbsp; ↗</span>
          </div>
        </div>
      </div>
    </section>
  );
}
