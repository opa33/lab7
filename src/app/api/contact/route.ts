import { NextResponse } from "next/server";

type ContactMessage = {
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

declare global {
  var __contactMessages: ContactMessage[] | undefined;
}

const contactMessages = globalThis.__contactMessages ?? (globalThis.__contactMessages = []);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Заполните все поля." }, { status: 400 });
    }
    if (!email.includes("@")) {
      return NextResponse.json({ error: "Введите корректный email." }, { status: 400 });
    }
    if (message.length < 10) {
      return NextResponse.json({ error: "Сообщение должно содержать минимум 10 символов." }, { status: 400 });
    }

    contactMessages.push({ name, email, message, createdAt: new Date().toISOString() });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Не удалось обработать запрос." }, { status: 400 });
  }
}
