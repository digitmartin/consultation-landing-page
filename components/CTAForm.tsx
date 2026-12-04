"use client";

import { useEffect } from "react";

const FLODESK_FORM_ID = "6b1123ae1d0875af85dbd29e";
const FLODESK_CONFIG = "eyJ0cmlnZ2VyIjp7Im1vZGUiOiJpbW1lZGlhdGVseSIsInZhbHVlIjowfSwib25TdWNjZXNzIjp7Im1vZGUiOiJyZWRpcmVjdCIsIm1lc3NhZ2UiOiIiLCJyZWRpcmVjdFVybCI6Imh0dHBzOi8vY29uc3VsdGF0aW9uLmFpLmRpZ2l0YWxtYXJ0aW5uLmNvbS90aGFuay15b3UifSwiY29pIjpmYWxzZSwic2hvd0ZvclJldHVyblZpc2l0b3JzIjp0cnVlLCJub3RpZmljYXRpb24iOnRydWUsImdkcHIiOnsiYWNjZXB0c01hcmtldGluZyI6ZmFsc2UsInByaXZhY3lQb2xpY3kiOnsiZW5hYmxlZCI6ZmFsc2UsIm1hbmRhdG9yeSI6ZmFsc2V9fSwidHJhY2tpbmdDb25maWciOnsibWV0YVBpeGVsSWQiOiIiLCJjb29raWVCYW5uZXJFbmFibGVkIjpmYWxzZSwiZ29vZ2xlQW5hbHl0aWNzSWQiOiIifX0=";

declare global { interface Window { fd?: (...args: unknown[]) => void; FlodeskObject?: string; } }

function loadFlodeskForm() {
  window.FlodeskObject = "fd";
  window.fd = window.fd || ((...args: unknown[]) => {
    const queued = window.fd as ((...items: unknown[]) => void) & { q?: unknown[][] };
    queued.q = queued.q || [];
    queued.q.push(args);
  });
  if (document.querySelector('script[data-flodesk-universal="true"]')) return;
  const script = document.createElement("script");
  script.async = true;
  script.type = "module";
  script.dataset.flodeskUniversal = "true";
  script.src = `https://assets.flodesk.com/universal.mjs?v=${Math.floor(Date.now() / 120000) * 60}`;
  document.head.appendChild(script);
}

export function CTAForm() {
  useEffect(() => { loadFlodeskForm(); window.fd?.("form:handle", { formId: FLODESK_FORM_ID, rootEl: `.${FLODESK_FORM_ID}` }); }, []);
  return <section id="book-call" className="section-wrap scroll-mt-4 pb-20">
    <div className={`${FLODESK_FORM_ID} mx-auto max-w-2xl rounded-[2rem] border border-border bg-surface p-6 shadow-blue sm:p-10`} data-ff-el="root" data-ff-version="3" data-ff-type="inline" data-ff-name="inlineNoImage" data-ff-stage="default">
      <div data-ff-el="config" data-ff-config={FLODESK_CONFIG} style={{ display: "none" }} />
      <div className="text-center"><p className="eyebrow">Book the Call</p><h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">One-to-One Consultation</h2><p className="mt-2 text-muted">Customized Strategy for Your Business</p></div>
      <form action={`https://form.flodesk.com/forms/${FLODESK_FORM_ID}/submit`} method="post" data-ff-el="form" className="mt-8 space-y-5">
        <FlodeskField label="Full Name" name="firstName" autoComplete="name" />
        <FlodeskField label="Active Email" name="email" type="email" autoComplete="email" />
        <FlodeskField label="WhatsApp Number" name="fields.whatsappNumber" type="tel" inputMode="tel" autoComplete="tel" />
        <FlodeskField label="Business Name" name="fields.businessName" autoComplete="organization" />
        <FlodeskField label="Website or Facebook URL" name="fields.websiteOrFacebookLink" type="url" />
        <FlodeskField label="Anything You Want to Say" name="fields.anythingYouWantToSay" textarea />
        <input aria-hidden="true" tabIndex={-1} type="text" name="confirm_email_address" className="hidden" autoComplete="off" />
        <button type="submit" data-ff-el="submit" className="min-h-12 w-full rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-blue transition hover:bg-[#0a5fc9] focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2 focus:ring-offset-surface">Book My Free Consultation</button>
        <p className="text-center text-sm text-muted">We respect your privacy. No spam.</p>
      </form>
    </div>
  </section>;
}

function FlodeskField({ label, name, type = "text", inputMode, autoComplete, textarea = false }: { label: string; name: string; type?: string; inputMode?: "tel"; autoComplete?: string; textarea?: boolean }) {
  const id = `field-${name.replaceAll(".", "-")}`;
  const shared = { id, name, required: true, placeholder: label, "data-ff-el": "field", className: "mt-2 min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-white outline-none placeholder:text-[#71809a] transition focus:border-primary-light focus:ring-2 focus:ring-primary/30" };
  return <div className="fd-form-group"><label htmlFor={id} className="font-medium text-white">{label}<span className="text-primary-light"> *</span></label>{textarea ? <textarea {...shared} rows={4} /> : <input {...shared} type={type} inputMode={inputMode} autoComplete={autoComplete} />}</div>;
}
