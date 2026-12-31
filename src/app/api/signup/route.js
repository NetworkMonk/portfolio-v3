import { zohoForm } from "@/config/signup";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  const data = await request.formData();
  const email = String(data.get("CONTACT_EMAIL") ?? "").trim();

  if (!EMAIL.test(email) || email.length > 254) {
    return Response.json({ error: "invalid_email" }, { status: 400 });
  }
  // People's submissions have this field removed in the browser.
  if (data.has("zc_spmSubmit")) {
    return Response.json({ error: "rejected" }, { status: 400 });
  }
  if (!zohoForm) {
    console.error("Sign-up failed: src/config/signup.js has no Zoho form yet");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    const response = await fetch(zohoForm.action, {
      method: "POST",
      body: new URLSearchParams({ ...zohoForm.fields, CONTACT_EMAIL: email }),
      signal: AbortSignal.timeout(10000),
    });
    // Zoho answers 200 with the same page for any address, so this only catches
    // outages and a form that has been changed or removed.
    const reply = await response.text();
    if (!response.ok || !reply.includes("##ZCJSONSTART##")) {
      throw new Error(`Zoho returned ${response.status} without its usual reply`);
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Sign-up failed:", error.message);
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
