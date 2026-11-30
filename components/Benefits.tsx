const benefits = ["Know exactly what to do to get more customers", "Get a plan made for your business, not generic advice", "Understand what is not working in your marketing today", "Learn what to do first, in simple words", "Get your customized plan as a PDF", "Start using the plan right after the call"];

export function Benefits() {
  return <section className="section-wrap"><h2 className="section-title">How You Benefit From This Consultation</h2><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{benefits.map((benefit, index) => <article key={benefit} className="fade-in rounded-2xl border border-border bg-surface p-6"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-light">0{index + 1}</span><p className="mt-5 font-medium leading-6 text-white">{benefit}</p></article>)}</div></section>;
}
