const audiences = ["Schools", "Churches", "Businesses", "NGOs", "Startups", "Organizations", "Individuals"];

/** A full purple band in the middle of the page, so the colour carries between the hero and the close. */
export function WhoWeBuildFor() {
  return (
    <section aria-labelledby="audience-title" className="on-brand">
      <div className="page-shell grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-36">
        <div>
          <p className="eyebrow" id="audience-title">Who we build for</p>
          <p className="mt-6 max-w-sm text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            If people need to find you, trust you or get something done with you online, we can help.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 font-display text-[clamp(2.4rem,11vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-text-primary lg:text-[clamp(3.5rem,6vw,6rem)]">
          {audiences.map((audience, index) => (
            <li key={audience}>
              {audience}
              {index < audiences.length - 1 ? "," : "."}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
