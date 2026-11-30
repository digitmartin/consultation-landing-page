const problems = ["Posting every day but not getting customers?", "Spending on ads and not sure where the money went?", "Not sure what is working in your marketing today?"];

export function Problem() {
  return <section className="section-wrap pt-0"><div className="fade-in rounded-[2rem] border border-border bg-surface p-6 sm:p-10"><div className="grid gap-4 md:grid-cols-3">{problems.map((problem) => <p key={problem} className="rounded-xl border border-border bg-background p-5 text-center font-medium leading-6 text-white">{problem}</p>)}</div></div></section>;
}
