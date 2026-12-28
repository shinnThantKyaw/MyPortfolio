import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown; // Honeypot field for simple bot filtering
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot submissions
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true, simulated: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please write a short message (at least 10 characters).",
      },
      { status: 400 }
    );
  }

  if (message.length > 3000) {
    return NextResponse.json(
      { ok: false, error: "Message is too long (max 3000 characters)." },
      { status: 400 }
    );
  }

  // TODO: Plug in Resend, Nodemailer, or Formspree when deploying.
  // Example with Resend:
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({ from, to, replyTo: email, subject, text: message });
  console.info("[portfolio/contact] simulated delivery:", {
    name,
    email,
    length: message.length,
  });

  await new Promise((resolve) => setTimeout(resolve, 450));

  return NextResponse.json({
    ok: true,
    simulated: true,
    message:
      "Thanks for reaching out! Your message passed validation (demo mode — connect Resend/SMTP in /api/contact to deliver live emails).",
  });
}
