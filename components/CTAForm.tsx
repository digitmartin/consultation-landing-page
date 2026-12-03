"use client";

import { FormEvent, useEffect, useState } from "react";

type Fields = {
  name: string;
  email: string;
  whatsapp: string;
  business: string;
  url: string;
  message: string;
};
type Errors = Partial<Record<keyof Fields, string>>;
type FlodeskHandler = ((
  event: string,
  options: { formId: string; rootEl: string },
) => void) & { q?: unknown[][] };
const initialFields: Fields = {
  name: "",
  email: "",
  whatsapp: "",
  business: "",
  url: "",
  message: "",
};
const FLODESK_FORM_ID = "6b1123ae1d0875af85dbd29e";
const FLODESK_ROOT_SELECTOR = "#flodesk-consultation-form";
const FLODESK_CONFIG =
  "eyJ0cmlnZ2VyIjp7Im1vZGUiOiJpbW1lZGlhdGVseSIsInZhbHVlIjowfSwib25TdWNjZXNzIjp7Im1vZGUiOiJyZWRpcmVjdCIsIm1lc3NhZ2UiOiIiLCJyZWRpcmVjdFVybCI6Imh0dHBzOi8vY29uc3VsdGF0aW9uLmFpLmRpZ2l0YWxtYXJ0aW5uLmNvbS90aGFuay15b3UifSwiY29pIjpmYWxzZSwic2hvd0ZvclJldHVyblZpc2l0b3JzIjp0cnVlLCJub3RpZmljYXRpb24iOmZhbHNlLCJnZHByIjp7ImFjY2VwdHNNYXJrZXRpbmciOmZhbHNlLCJwcml2YWN5UG9saWN5Ijp7ImVuYWJsZWQiOmZhbHNlfX0sInRyYWNraW5nQ29uZmlnIjp7Im1ldGFQaXhlbElkIjoiIiwiY29va2llQmFubmVyRW5hYmxlZCI6ZmFsc2UsImdvb2dsZUFuYWx5dGljc0lkIjoiIn19";
declare global {
  interface Window {
    fd?: FlodeskHandler;
  }
}

export function CTAForm() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  useEffect(() => {
    if (!window.fd) {
      const queuedHandler = ((...args: unknown[]) => {
        (queuedHandler.q = queuedHandler.q || []).push(args);
      }) as FlodeskHandler;
      window.fd = queuedHandler;
      const script = document.createElement("script");
      script.async = true;
      script.type = "module";
      script.src = "https://assets.flodesk.com/universal.mjs";
      document.head.appendChild(script);
    }
    window.fd("form:handle", {
      formId: FLODESK_FORM_ID,
      rootEl: FLODESK_ROOT_SELECTOR,
    });
  }, []);
  function updateField(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }
  function validate() {
    const next: Errors = {};
    if (!fields.name.trim()) next.name = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(fields.email))
      next.email = "Please enter an active email address.";
    if (!/^[0-9+()\-\s]{7,}$/.test(fields.whatsapp))
      next.whatsapp = "Please enter a valid WhatsApp number.";
    if (!fields.business.trim())
      next.business = "Please enter your business name.";
    if (!fields.url.trim())
      next.url = "Please enter your website or Facebook URL.";
    if (!fields.message.trim()) next.message = "Please enter a message.";
    return next;
  }
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      event.preventDefault();
      return;
    }
    setIsSubmitting(true);
  }
  return (
    <section id="book-call" className="section-wrap scroll-mt-4 pb-20">
      <div
        id="flodesk-consultation-form"
        data-ff-el="root"
        data-ff-version="3"
        data-ff-type="inline"
        data-ff-stage="default"
        className="mx-auto max-w-2xl rounded-[2rem] border border-border bg-surface p-6 shadow-blue sm:p-10"
      >
        <div
          data-ff-el="config"
          data-ff-config={FLODESK_CONFIG}
          className="hidden"
        />
        <div className="text-center">
          <p className="eyebrow">Book the Call</p>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            One-to-One Consultation
          </h2>
          <p className="mt-2 text-muted">
            Customized Strategy for Your Business
          </p>
        </div>
        <form
          action={`https://form.flodesk.com/forms/${FLODESK_FORM_ID}/submit`}
          method="post"
          noValidate
          onSubmit={handleSubmit}
          data-ff-el="form"
          className="mt-8 space-y-5"
        >
          <div data-ff-el="content">
            <div data-ff-el="fields">
              <Field
                label="Full Name"
                name="name"
                formName="firstName"
                value={fields.name}
                error={errors.name}
                onChange={updateField}
                required
              />
              <Field
                label="Active Email"
                name="email"
                formName="email"
                type="email"
                value={fields.email}
                error={errors.email}
                onChange={updateField}
                required
              />
              <Field
                label="WhatsApp Number"
                name="whatsapp"
                formName="fields.whatsappNumber"
                type="tel"
                inputMode="tel"
                value={fields.whatsapp}
                error={errors.whatsapp}
                onChange={updateField}
                required
              />
              <Field
                label="Business Name"
                name="business"
                formName="fields.businessName"
                value={fields.business}
                error={errors.business}
                onChange={updateField}
                required
              />
              <Field
                label="Website or Facebook URL"
                name="url"
                formName="fields.websiteOrFacebookLink"
                type="url"
                value={fields.url}
                error={errors.url}
                onChange={updateField}
                required
              />
              <Field
                label="Anything You Want to Say"
                name="message"
                formName="fields.anythingYouWantToSay"
                value={fields.message}
                error={errors.message}
                onChange={updateField}
                required
                textarea
              />
              <input
                type="text"
                name="confirm_email_address"
                autoComplete="off"
                tabIndex={-1}
                className="hidden"
              />
            </div>
            <div data-ff-el="footer">
              <button
                disabled={isSubmitting}
                type="submit"
                data-ff-el="submit"
                className="min-h-12 w-full rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-blue transition hover:bg-[#0a5fc9] disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2 focus:ring-offset-surface"
              >
                {isSubmitting ? "Booking..." : "Book My Free Consultation"}
              </button>
            </div>
          </div>
          <p className="text-center text-sm text-muted">
            We respect your privacy. No spam.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  formName,
  type = "text",
  inputMode,
  value,
  error,
  onChange,
  required,
  textarea,
}: {
  label: string;
  name: keyof Fields;
  formName: string;
  type?: string;
  inputMode?: "tel";
  value: string;
  error?: string;
  onChange: (key: keyof Fields, value: string) => void;
  required?: boolean;
  textarea?: boolean;
}) {
  const id = `field-${name}`;
  const shared = {
    id,
    name: formName,
    value,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => onChange(name, event.target.value),
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    className: `mt-2 min-h-12 w-full rounded-xl border ${error ? "border-red-400" : "border-border"} bg-background px-4 py-3 text-white outline-none placeholder:text-[#71809a] transition focus:border-primary-light focus:ring-2 focus:ring-primary/30`,
  };
  return (
    <div>
      <label htmlFor={id} className="font-medium text-white">
        {label}
        {required ? <span className="text-primary-light"> *</span> : null}
      </label>
      {textarea ? (
        <textarea {...shared} rows={4} placeholder={label} />
      ) : (
        <input
          {...shared}
          type={type}
          inputMode={inputMode}
          placeholder={label}
        />
      )}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
