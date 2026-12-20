import { NextResponse } from "next/server";

import { saveContactMessage } from "@/lib/contact-db";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный формат запроса." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Некорректный формат запроса." }, { status: 400 });
  }

  const payload = body as {
    name?: unknown;
    email?: unknown;
    message?: unknown;
  };
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Заполните все поля." }, { status: 400 });
  }
  if (name.length > 100) {
    return NextResponse.json({ error: "Имя не должно превышать 100 символов." }, { status: 400 });
  }
  if (email.length > 254 || !email.includes("@") || !emailPattern.test(email)) {
    return NextResponse.json({ error: "Введите корректный email." }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json({ error: "Сообщение должно содержать минимум 10 символов." }, { status: 400 });
  }
  if (message.length > 5000) {
    return NextResponse.json({ error: "Сообщение не должно превышать 5000 символов." }, { status: 400 });
  }

  try {
    saveContactMessage({ name, email, message });
  } catch (error) {
    console.error("Contact database write failed:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      { error: "Не удалось сохранить сообщение. Попробуйте позже." },
      { status: 503 },
    );
  }
  return NextResponse.json({ success: true }, { status: 201 });
}
