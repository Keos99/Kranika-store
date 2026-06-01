import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import type { OrderPayload } from "@/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RECIPIENT = process.env.ORDER_RECIPIENT_EMAIL || "info@kranika.ru";

function rub(n: number): string {
  return new Intl.NumberFormat("ru-RU").format(n) + " ₽";
}

function isValid(p: any): p is OrderPayload {
  return (
    p &&
    p.customer &&
    typeof p.customer.name === "string" &&
    typeof p.customer.phone === "string" &&
    typeof p.customer.email === "string" &&
    typeof p.customer.address === "string" &&
    Array.isArray(p.items) &&
    p.items.length > 0 &&
    typeof p.total === "number"
  );
}

function buildEmail(order: OrderPayload, orderId: string) {
  const { customer, items, total } = order;

  const rows = items
    .map(
      (i) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #eee">${i.name}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:center">${i.quantity}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:right">${rub(i.price)}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:right">${rub(i.price * i.quantity)}</td>
      </tr>`,
    )
    .join("");

  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#1a1a1a">
    <div style="background:#14110d;padding:24px;text-align:center;border-radius:12px 12px 0 0">
      <h1 style="color:#d4af37;margin:0;font-size:22px;letter-spacing:1px">КРАНИКА</h1>
      <p style="color:#bbb;margin:4px 0 0;font-size:12px">Премиальная сантехника</p>
    </div>
    <div style="border:1px solid #eee;border-top:none;padding:24px;border-radius:0 0 12px 12px">
      <h2 style="font-size:18px">Новый заказ ${orderId}</h2>
      <p style="color:#555">Поступил новый заказ через сайт. Данные покупателя:</p>
      <table style="width:100%;border-collapse:collapse;margin:12px 0">
        <tr><td style="padding:6px 0;color:#888;width:140px">Имя</td><td><b>${customer.name}</b></td></tr>
        <tr><td style="padding:6px 0;color:#888">Телефон</td><td><a href="tel:${customer.phone}">${customer.phone}</a></td></tr>
        <tr><td style="padding:6px 0;color:#888">E-mail</td><td><a href="mailto:${customer.email}">${customer.email}</a></td></tr>
        <tr><td style="padding:6px 0;color:#888">Адрес</td><td>${customer.address}</td></tr>
        ${customer.comment ? `<tr><td style="padding:6px 0;color:#888">Комментарий</td><td>${customer.comment}</td></tr>` : ""}
      </table>

      <h3 style="font-size:15px;margin-top:20px">Состав заказа</h3>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <thead>
          <tr style="background:#faf9f6">
            <th style="padding:8px 12px;text-align:left">Товар</th>
            <th style="padding:8px 12px;text-align:center">Кол-во</th>
            <th style="padding:8px 12px;text-align:right">Цена</th>
            <th style="padding:8px 12px;text-align:right">Сумма</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>

      <p style="text-align:right;font-size:18px;margin-top:16px">
        Итого: <b style="color:#a8841d">${rub(total)}</b>
      </p>
    </div>
  </div>`;

  const text =
    `Новый заказ ${orderId}\n\n` +
    `Имя: ${customer.name}\nТелефон: ${customer.phone}\nE-mail: ${customer.email}\n` +
    `Адрес: ${customer.address}\n` +
    (customer.comment ? `Комментарий: ${customer.comment}\n` : "") +
    `\nСостав заказа:\n` +
    items.map((i) => `- ${i.name} × ${i.quantity} = ${rub(i.price * i.quantity)}`).join("\n") +
    `\n\nИтого: ${rub(total)}`;

  return { html, text };
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректные данные заказа" }, { status: 400 });
  }

  if (!isValid(payload)) {
    return NextResponse.json({ error: "Заполните обязательные поля заказа" }, { status: 400 });
  }

  const order = payload as OrderPayload;
  const orderId = `KR-${Date.now().toString().slice(-6)}`;
  const { html, text } = buildEmail(order, orderId);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, SMTP_SECURE } = process.env;

  // SMTP не настроен — режим разработки: логируем заказ и возвращаем успех.
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
    console.info(
      `\n📩 [Краника] Новый заказ ${orderId} (SMTP не настроен — письмо не отправлено)\n${text}\n`,
    );
    return NextResponse.json({
      ok: true,
      orderId,
      note: "Заказ принят. (Демо-режим: настройте SMTP в .env.local для отправки писем на e-mail продавца.)",
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 465,
      secure: SMTP_SECURE ? SMTP_SECURE === "true" : true,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    });

    await transporter.sendMail({
      from: SMTP_FROM || `Краника <${SMTP_USER}>`,
      to: RECIPIENT,
      replyTo: order.customer.email,
      subject: `Новый заказ ${orderId} — ${order.customer.name}`,
      text,
      html,
    });

    return NextResponse.json({ ok: true, orderId });
  } catch (err) {
    console.error("[Краника] Ошибка отправки письма:", err);
    return NextResponse.json(
      { error: "Не удалось отправить письмо. Проверьте настройки SMTP." },
      { status: 502 },
    );
  }
}
