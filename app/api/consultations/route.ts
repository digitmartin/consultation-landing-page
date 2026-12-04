import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const requiredEnvironment = [
  "SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "BUSINESS_EMAIL", "EMAIL_FROM", "FLODESK_API_KEY", "FLODESK_SEGMENT_ID",
] as const;
type Consultation = { name: string; email: string; whatsapp: string; business: string; url: string; message: string };
type FlodeskCustomField = { key: string; label: string };
const customFieldLabels = { whatsapp: "WhatsApp Number", business: "Business Name", url: "Website or Facebook URL", message: "Consultation Message" } as const;

const escapeHtml = (value: string) => value.replace(/[&<>\"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '\"': "&quot;", "'": "&#39;" })[character]!);
function isConsultation(value: unknown): value is Consultation { if (!value || typeof value !== "object") return false; const record = value as Record<string, unknown>; return ["name", "email", "whatsapp", "business", "url", "message"].every((key) => typeof record[key] === "string" && record[key].trim().length > 0 && record[key].trim().length <= 5_000); }
function emailHtml(consultation: Consultation) { const rows = Object.entries(consultation).map(([label, value]) => `<tr><td style="padding:8px;font-weight:600">${escapeHtml(label)}</td><td style="padding:8px">${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`).join(""); return `<table style="border-collapse:collapse;font-family:Arial,sans-serif"><tbody>${rows}</tbody></table>`; }
function flodeskHeaders() { return { Authorization: `Basic ${Buffer.from(`${process.env.FLODESK_API_KEY}:`).toString("base64")}`, "Content-Type": "application/json", "User-Agent": "Digital Martin consultation form" }; }

async function flodeskRequest(path: string, init?: RequestInit) {
  const response = await fetch(`https://api.flodesk.com/v1${path}`, { ...init, headers: { ...flodeskHeaders(), ...init?.headers }, cache: "no-store", signal: AbortSignal.timeout(10_000) });
  if (!response.ok) { const detail = await response.text(); throw new Error(`Flodesk request failed (${response.status}): ${detail.slice(0, 500)}`); }
  return response;
}
function customFieldsFromPayload(payload: unknown): FlodeskCustomField[] {
  // Flodesk returns a plain array from GET /custom-fields/all (not { data: [...] }).
  const candidates = Array.isArray(payload) ? payload : (payload as { data?: unknown })?.data;
  if (!Array.isArray(candidates)) throw new Error("Flodesk returned an invalid custom-field response.");
  return candidates.filter((field): field is FlodeskCustomField => !!field && typeof field === "object" && typeof (field as FlodeskCustomField).key === "string" && typeof (field as FlodeskCustomField).label === "string");
}
async function getCustomFieldKeys() {
  const payload: unknown = await (await flodeskRequest("/custom-fields/all")).json();
  const fields = new Map(customFieldsFromPayload(payload).map((field) => [field.label, field.key]));
  for (const label of Object.values(customFieldLabels)) {
    if (fields.has(label)) continue;
    const created = (await (await flodeskRequest("/custom-fields", { method: "POST", body: JSON.stringify({ label }) })).json()) as FlodeskCustomField;
    if (!created.key || created.label !== label) throw new Error("Flodesk did not return the custom field it created.");
    fields.set(created.label, created.key);
  }
  return fields;
}
async function saveToFlodesk(consultation: Consultation) {
  const fields = await getCustomFieldKeys();
  const [firstName, ...remainingNames] = consultation.name.trim().split(/\s+/);
  const customFields = Object.fromEntries([[fields.get(customFieldLabels.whatsapp)!, consultation.whatsapp.trim()], [fields.get(customFieldLabels.business)!, consultation.business.trim()], [fields.get(customFieldLabels.url)!, consultation.url.trim()], [fields.get(customFieldLabels.message)!, consultation.message.trim()]]);
  await flodeskRequest("/subscribers", { method: "POST", body: JSON.stringify({ email: consultation.email.trim().toLowerCase(), first_name: firstName, last_name: remainingNames.join(" ") || undefined, custom_fields: customFields, segment_ids: [process.env.FLODESK_SEGMENT_ID!.trim()], double_optin: false, optin_timestamp: new Date().toISOString() }) });
}
async function sendEmails(consultation: Consultation) {
  const transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT), secure: Number(process.env.SMTP_PORT) === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
  await transporter.verify();
  const details = emailHtml(consultation);
  await Promise.all([
    transporter.sendMail({ from: process.env.EMAIL_FROM, to: process.env.BUSINESS_EMAIL, replyTo: consultation.email, subject: `New consultation request from ${consultation.name}`, html: `<h1>New consultation request</h1>${details}` }),
    transporter.sendMail({ from: process.env.EMAIL_FROM, to: consultation.email, replyTo: process.env.BUSINESS_EMAIL, subject: "We received your consultation request", html: `<h1>Thank you, ${escapeHtml(consultation.name)}.</h1><p>We received your request and will contact you soon.</p><h2>Your submission</h2>${details}` }),
  ]);
}
export async function POST(request: Request) {
  try {
    if (requiredEnvironment.some((key) => !process.env[key]?.trim())) { console.error("Consultation delivery is missing required environment variables."); return NextResponse.json({ error: "Submission service is temporarily unavailable." }, { status: 503 }); }
    const consultation: unknown = await request.json();
    if (!isConsultation(consultation) || !/^\S+@\S+\.\S+$/.test(consultation.email)) return NextResponse.json({ error: "Please complete all required fields with a valid email address." }, { status: 400 });
    // Do not email the customer until their details have successfully entered the requested Flodesk segment.
    await saveToFlodesk(consultation);
    await sendEmails(consultation);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Consultation submission failed", error);
    return NextResponse.json({ error: "We could not save your request. Please try again shortly." }, { status: 502 });
  }
}
