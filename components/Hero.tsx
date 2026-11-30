export function Hero() {
  return (
    <section className="hero-glow relative isolate overflow-hidden px-5 pb-20 pt-12 text-center sm:pb-28 sm:pt-16">
      <div className="fade-in mx-auto max-w-4xl">
        <h1 className="text-balance text-[clamp(2.25rem,8vw,4.75rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-white">Get a <span className="text-primary-light">Customized Marketing Plan</span> for Your Business. Free.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-muted sm:text-lg">Book a free 1-hour one-to-one AI marketing consultation. Leave with a customized digital marketing plan in PDF format.</p>
        <div className="mx-auto mt-7 max-w-xl space-y-1 text-sm leading-6 text-[#c7d1e2] sm:text-base">
          <p>Posting every day but not getting customers?</p><p>Spending on ads and not sure where the money went?</p><p>This free 1-hour AI Marketing Consultation Call is for business owners who want more customers.</p><p>We look at your business and give you a clear plan you can follow.</p>
        </div>
        <a href="#book-call" className="mt-9 inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-7 py-3 font-bold text-white shadow-blue transition hover:bg-[#0a5fc9] focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2 focus:ring-offset-background">Book Free Consultation</a>
      </div>
    </section>
  );
}
