const steps = [
  { title: "Discover", body: "We start with your idea, the people it is for, and what a good result looks like to you." },
  { title: "Design", body: "You see the direction before we write the code, so changes are easy while they are still cheap." },
  { title: "Build", body: "The design becomes a working site, checked on phones as well as big screens." },
  { title: "Launch", body: "We put it live, check it properly, and hand over everything you need to run it." },
];

export function ProcessSection() {
  return (
    <section aria-labelledby="process-title" className="section">
      <div className="page-shell">
        <p className="eyebrow">How we work</p>
        <h2 className="mt-5 font-display text-[clamp(2.6rem,11vw,4rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em] text-text-primary lg:text-[clamp(4rem,5.6vw,5.5rem)]" id="process-title">
          From idea <span className="text-brand-soft">to launch.</span>
        </h2>
        <ol className="mt-14 border-t border-border sm:mt-20">
          {steps.map((step, index) => (
            <li className="grid gap-3 border-b border-border py-7 sm:grid-cols-[4rem_1fr_1.2fr] sm:items-baseline sm:gap-8 sm:py-9" key={step.title}>
              <span className="font-display text-sm text-brand-soft">0{index + 1}</span>
              <h3 className="font-display text-3xl font-bold tracking-[-0.025em] text-text-primary sm:text-4xl">{step.title}</h3>
              <p className="max-w-xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
