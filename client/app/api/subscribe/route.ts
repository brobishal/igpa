// Forwards sign-ups to the newsletter tool. Set NEWSLETTER_WEBHOOK_URL to a
// MailerLite, Brevo or automation endpoint that accepts { email, lists }.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const lists = Array.isArray(body?.lists) ? body.lists.filter((l: unknown) => typeof l === "string") : [];

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!webhook) {
    return Response.json(
      { message: "Sign-up is not connected yet. Please email info@igpa.org.np to be added." },
      { status: 503 },
    );
  }

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, lists }),
  }).catch(() => null);

  if (!res?.ok) {
    return Response.json({ message: "Sign-up failed. Please try again later." }, { status: 502 });
  }
  return Response.json({ message: "Thank you. Check your inbox to confirm." });
}
