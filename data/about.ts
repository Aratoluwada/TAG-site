export const principles = [
  {
    title: "Built with intent",
    body: "We design around the problem and the people who have it. If a section has no job to do, it does not go in.",
  },
  {
    title: "Design that works",
    body: "It has to look good and still be easy on a small phone with a slow connection.",
  },
  {
    title: "Tech without the noise",
    body: "We pick tools that suit the job and explain them in plain words, so you always know what you have.",
  },
] as const;

export type TeamMember = {
  /** Leave undefined to show the placeholder card. */
  name?: string;
  role: string;
  bio?: string;
};

/**
 * PLACEHOLDERS. Add `name` and `bio` to an entry and the "coming soon" text goes away.
 * Add or remove entries freely.
 */
export const team: TeamMember[] = [{ role: "Founder" }, { role: "Team" }];
