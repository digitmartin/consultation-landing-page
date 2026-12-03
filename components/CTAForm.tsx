"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Fields = { name: string; email: string; whatsapp: string; business: string; url: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
const initialFields: Fields = { name: "", email: "", whatsapp: "", business: "", url: "", message: "" };

export function CTAForm() {
  const router = useRouter();
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  function updateField(key: keyof Fields, value: string) { setFields((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: undefined })); setSubmitError(""); }
  function validate() { const next: Errors = {}; if (!fields.name.trim()) next.name = "Please enter your full name."; if (!/^\S+@\S+\.\S+$/.test(fields.email)) next.email = "Please enter an active email address."; if (!/^[0-9+()\-\s]{7,}$/.test(fields.whatsapp)) next.whatsapp = "Please enter a valid WhatsApp number."; if (!fields.business.trim()) next.business = "Please enter your business name."; if (!fields.url.trim()) next.url = "Please enter your website or Facebook URL."; if (!fields.message.trim()) next.message = "Please enter a message."; return next; }
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const nextErrors = validate(); setErrors(nextErrors); if (Object.keys(nextErrors).length) return;
    setIsSubmitting(true); setSubmitError("");
    try { const response = await fetch("/api/consultations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fields) }); const result = (await response.json()) as { error?: string }; if (!response.ok) throw new Error(result.error || "We could not send your request. Please try again."); router.push("/thank-you"); }
    catch (error) { setSubmitError(error instanceof Error ? error.message : "We could not send your request. Please try again."); setIsSubmitting(false); }
  }
  return <section id="book-call" className="section-wrap scroll-mt-4 pb-20"><div className="mx-auto max-w-2xl rounded-[2rem] border border-border bg-surface p-6 shadow-blue sm:p-10"><div className="text-center"><p className="eyebrow">Book the Call</p><h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">One-to-One Consultation</h2><p className="mt-2 text-muted">Customized Strategy for Your Business</p></div><form noValidate onSubmit={handleSubmit} className="mt-8 space-y-5"><Field label="Full Name" name="name" value={fields.name} error={errors.name} onChange={updateField} required /><Field label="Active Email" name="email" type="email" value={fields.email} error={errors.email} onChange={updateField} required /><Field label="WhatsApp Number" name="whatsapp" type="tel" inputMode="tel" value={fields.whatsapp} error={errors.whatsapp} onChange={updateField} required /><Field label="Business Name" name="business" value={fields.business} error={errors.business} onChange={updateField} required /><Field label="Website or Facebook URL" name="url" type="url" value={fields.url} error={errors.url} onChange={updateField} required /><Field label="Anything You Want to Say" name="message" value={fields.message} error={errors.message} onChange={updateField} required textarea />{submitError ? <p role="alert" className="rounded-xl border border-red-400/50 bg-red-950/30 px-4 py-3 text-sm text-red-200">{submitError}</p> : null}<button disabled={isSubmitting} type="submit" className="min-h-12 w-full rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-blue transition hover:bg-[#0a5fc9] disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2 focus:ring-offset-surface">{isSubmitting ? "Booking..." : "Book My Free Consultation"}</button><p className="text-center text-sm text-muted">We respect your privacy. No spam.</p></form></div></section>;
}

function Field({ label, name, type = "text", inputMode, value, error, onChange, required, textarea }: { label: string; name: keyof Fields; type?: string; inputMode?: "tel"; value: string; error?: string; onChange: (key: keyof Fields, value: string) => void; required?: boolean; textarea?: boolean }) { const id = `field-${name}`; const shared = { id, name, value, onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(name, event.target.value), "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : undefined, className: `mt-2 min-h-12 w-full rounded-xl border ${error ? "border-red-400" : "border-border"} bg-background px-4 py-3 text-white outline-none placeholder:text-[#71809a] transition focus:border-primary-light focus:ring-2 focus:ring-primary/30` }; return <div><label htmlFor={id} className="font-medium text-white">{label}{required ? <span className="text-primary-light"> *</span> : null}</label>{textarea ? <textarea {...shared} rows={4} placeholder={label} /> : <input {...shared} type={type} inputMode={inputMode} placeholder={label} />}{error ? <p id={`${id}-error`} className="mt-2 text-sm text-red-300">{error}</p> : null}</div>; }
