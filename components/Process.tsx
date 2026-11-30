const steps = [
  ["Fill out the form.", "Tell us about your business and what you want to say."],
  ["Talk to us one-to-one.", "We discuss your business and your biggest marketing problem in a free 1-hour call."],
  ["Get your customized plan.", "You receive a digital marketing plan in PDF format that you can start using immediately."],
];

export function Process() {
  return <section className="section-wrap"><h2 className="section-title">Consultation Process</h2><div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">{steps.map(([title, description], index) => <article key={title} className="fade-in rounded-2xl border border-border bg-surface p-6"><span className="text-sm font-bold text-primary-light">STEP {index + 1}</span><h3 className="mt-4 text-xl font-bold text-white">{title}</h3><p className="mt-3 leading-7 text-muted">{description}</p></article>)}</div></section>;
}
