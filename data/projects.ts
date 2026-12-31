/** A real screenshot, stored in /public. Use a 16:10 desktop capture (1440x900). */
export type ProjectImage = { src: string; alt: string };

/** Portfolio filter categories. A project can belong to more than one. */
export const projectFilters = ["Websites", "Web apps", "Schools", "Churches", "Events", "Hackathons"] as const;

export type ProjectFilter = (typeof projectFilters)[number];

/** One editorial block on a project page. Add as many as the story needs. */
export type CaseStudySection = { label: string; heading: string; body: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  href: string;
  image: ProjectImage;
  filters: ProjectFilter[];
  /** Shown on the home page. */
  featured?: boolean;
  /** Dark background for the home page card, taken from the project's own colours. */
  tone?: string;
  technologies?: string[];
  /** What was delivered, shown on the project page. */
  services?: string[];
  /** Real, live site. When set, the project page shows a "Visit site" link. */
  liveUrl?: string;
  caseStudy: { sections: CaseStudySection[] };
};

/**
 * To add a project:
 *   1. Save a 1440x900 screenshot to /public/images/work/<slug>.webp and point `image` at it.
 *   2. Set `liveUrl` to the live site and pick one or more `filters`.
 *   3. List `services` and `technologies` (only what's true).
 *   4. Write `caseStudy.sections`. Each one renders as an editorial block on /work/[slug].
 *
 * The filter bar on /work only shows categories that have at least one project.
 */
export const projects: Project[] = [
  {
    slug: "royalty-hall-schools",
    name: "Royalty Hall Schools",
    category: "School website",
    description:
      "A website for a Christian school in Abeokuta, covering its academics, facilities and leadership, with online registration.",
    href: "/work/royalty-hall-schools",
    image: { src: "/images/work/royalty-hall-schools.webp", alt: "Royalty Hall Schools home page with a photo of the school building" },
    filters: ["Websites", "Schools"],
    featured: true,
    tone: "#4a2620",
    services: ["Design", "Website", "Online registration"],
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveUrl: "https://royaltyhallschools.vercel.app",
    caseStudy: {
      sections: [
        { label: "The job", heading: "Answer a parent's first questions.", body: "Parents want to see the school, know who runs it and understand what their child will learn. The site gives each of those its own page: about, gallery, facilities, management and contact." },
        { label: "What it does", heading: "Registration without the trip.", body: "A parent can fill in the registration form on their phone, and the details go straight to the school. The register button stays in the main menu, so it is never more than one tap away." },
        { label: "The look", heading: "The school's own purple, used with care.", body: "The design is built from the school's purple and photos of its real building and pupils, so the site feels like the place families will visit." },
      ],
    },
  },
  {
    slug: "city-harvest-church",
    name: "City Harvest Church",
    category: "Church website",
    description:
      "The website for City Harvest Church International in Abeokuta: leadership, services and events, music with lyrics, and how to visit.",
    href: "/work/city-harvest-church",
    image: { src: "/images/work/city-harvest-church.webp", alt: "City Harvest Church home page with a worship leader on stage" },
    filters: ["Websites", "Churches"],
    featured: true,
    tone: "#0a3320",
    services: ["Design", "Website"],
    technologies: ["Astro", "CSS", "TypeScript"],
    liveUrl: "https://cityharvestchurchabk.vercel.app",
    caseStudy: {
      sections: [
        { label: "The job", heading: "Make a first visit feel easy.", body: "Someone new needs the service times, the address and a sense of the people before they walk in. Those answers sit on the home page and the visit page, with a map and directions." },
        { label: "What it does", heading: "The church's own songs, with lyrics.", body: "The church writes its own music. The site has a searchable song list with lyrics, so members can find a song and sing along from their phones." },
        { label: "The look", heading: "Dark, warm and full of real people.", body: "Photos from actual services lead every page, set against black with the green from the church's logo." },
      ],
    },
  },
  {
    slug: "ajuju",
    name: "Ajuju",
    category: "Multiplayer game app",
    description: "A web app of quick games to play alone or live with friends. Ajuju means \u201cquestion\u201d in Igbo.",
    href: "/work/ajuju",
    image: { src: "/images/work/ajuju.webp", alt: "Ajuju welcome screen in lime green with game stickers" },
    filters: ["Web apps"],
    featured: true,
    tone: "#2b3a0c",
    services: ["Product design", "Web app"],
    technologies: ["Next.js", "TypeScript", "Supabase"],
    liveUrl: "https://ajuju.pxxlspace.cv",
    caseStudy: {
      sections: [
        { label: "The idea", heading: "Game night, without the setup.", body: "Friends join a private room with a link or a code and play together from their own phones. There is no matchmaking with strangers, and guests can play without an account." },
        { label: "What it does", heading: "Eight games, solo or live.", body: "Players can choose from Tic-Tac-Toe, Memory Match, flag and capital quizzes, trivia, word guessing and more. There are difficulty levels, timed rounds, and leaderboards for each game and overall." },
        { label: "Under the hood", heading: "The server keeps score.", body: "Moves, timers and points are decided on the server, so a live room stays in step and the leaderboard stays fair." },
      ],
    },
  },
  {
    slug: "safeclaim",
    name: "SafeClaim AI",
    category: "Hackathon prototype",
    description:
      "A fact-checking prototype for Nigeria that compares viral claims with official documents and shows the passage it relied on.",
    href: "/work/safeclaim",
    image: { src: "/images/work/safeclaim.webp", alt: "SafeClaim AI home page with the headline The trusted neighbour with the receipts" },
    filters: ["Web apps", "Hackathons"],
    featured: true,
    tone: "#16303f",
    services: ["Interface design", "Front end"],
    technologies: ["React", "Vite", "FastAPI"],
    liveUrl: "https://safeclaim.vercel.app",
    caseStudy: {
      sections: [
        { label: "The problem", heading: "Rumours travel faster than notices.", body: "Health scares, loan app claims and benefit announcements spread through group chats long before anyone checks them. SafeClaim was built for OSCA OPEN//BUILD 2026 to make checking feel as quick as forwarding." },
        { label: "What it does", heading: "Show the evidence, or say there isn't any.", body: "A person asks about a claim and sees the matching passage from an official source. When nothing relevant is found, the tool says so instead of guessing." },
        { label: "Status", heading: "A prototype, labelled as one.", body: "The public version runs in a marked demo mode with a small set of documents. It is not a production fact-checker or a source of medical or legal advice." },
      ],
    },
  },
  {
    slug: "mev",
    name: "MEV",
    category: "Hackathon prototype",
    description: "A mobile-first tool that checks medicine packaging details against a snapshot of the NAFDAC registry.",
    href: "/work/mev",
    image: { src: "/images/work/mev.webp", alt: "MEV home page with the headline Know what the records say" },
    filters: ["Web apps", "Hackathons"],
    services: ["Interface design", "Web app"],
    technologies: ["React", "Vite", "Express"],
    liveUrl: "https://mev-gamma.vercel.app",
    caseStudy: {
      sections: [
        { label: "The problem", heading: "A registration number is hard to check.", body: "Most people holding a medicine pack have no simple way to compare it with the official record. MEV puts that comparison in one place." },
        { label: "What it does", heading: "Photo, text or voice.", body: "A person can scan the pack, type the details or say them aloud. MEV sets them beside the registry entry and points out what matches and what does not." },
        { label: "The limits", heading: "Clear about what it cannot prove.", body: "A matching record confirms the registration. It cannot confirm that a particular pack is genuine, and the site says that at the top of the page." },
      ],
    },
  },
  {
    slug: "vio",
    name: "VIO",
    category: "Team hackathon project",
    description: "Voice It Out lets Nigerian university students report academic problems privately and in a structured way.",
    href: "/work/vio",
    image: { src: "/images/work/vio.webp", alt: "Three phone screens from VIO, including the home page headline Every student deserves to be listened to" },
    filters: ["Web apps", "Hackathons", "Schools"],
    services: ["Student-facing pages"],
    technologies: ["React", "Vite", "JavaScript"],
    caseStudy: {
      sections: [
        { label: "The problem", heading: "Students stay quiet for good reasons.", body: "Missed lectures and unfair assessment often go unreported because speaking up feels risky. VIO gives students a private, factual way to do it." },
        { label: "Our part", heading: "The pages students see.", body: "VIO is a team project. Our work was the student-facing front end in React, from the home page through to sign-in and reporting." },
        { label: "The approach", heading: "Patterns in public, names kept out.", body: "The public view shows combined patterns instead of individual reports, and each stage of a report's progress is explained in plain words." },
      ],
    },
  },
  {
    slug: "campmeeting-2026",
    name: "Campmeeting 2026",
    category: "Event website",
    description: "An event page for City Harvest's Homecoming & Campmeeting where people made their own \u201cI will be attending\u201d card.",
    href: "/work/campmeeting-2026",
    image: { src: "/images/work/campmeeting-2026.webp", alt: "Homecoming and Campmeeting 2026 page with a sample attendance card" },
    filters: ["Websites", "Churches", "Events"],
    services: ["Design", "Event website", "Card maker"],
    technologies: ["React", "Vite"],
    liveUrl: "https://campmeeting-2026-gamma.vercel.app",
    caseStudy: {
      sections: [
        { label: "The job", heading: "Let the guests do the inviting.", body: "The five-day event ran in Abeokuta in October 2026. The church wanted members to spread the word in the places they already talk, mostly WhatsApp." },
        { label: "What it does", heading: "A name, a photo, a finished card.", body: "Visitors type a first name, add a photo and move it into place. They get an image that is ready to share, along with an invitation message." },
        { label: "Privacy", heading: "Photos stay on the phone.", body: "The card is made inside the visitor's browser, so their photo is never uploaded to a server." },
      ],
    },
  },
  {
    slug: "epwf-conference",
    name: "EPWF Conference",
    category: "Event website",
    description: "An event page and attendance card maker for the Effective Pastors' Wives Forum conference, Made for More.",
    href: "/work/epwf-conference",
    image: { src: "/images/work/epwf-conference.webp", alt: "EPWF Conference 2026 page in pink and maroon with the event flyer" },
    filters: ["Websites", "Churches", "Events"],
    services: ["Design", "Event website", "Card maker"],
    technologies: ["React", "Vite"],
    caseStudy: {
      sections: [
        { label: "The job", heading: "One page for the whole conference.", body: "The one-day conference took place in Abeokuta in December 2026. The page brings the date, venue, registration link and common questions together." },
        { label: "What it does", heading: "A card for every guest.", body: "Guests add their name, with a title if they use one, and a photo. The page turns that into a personal attendance card they can share." },
        { label: "The look", heading: "Taken straight from the flyer.", body: "The pink and maroon come from the conference artwork, so the page, the flyer and the cards look like one event." },
      ],
    },
  },
  {
    slug: "siwes-defense",
    name: "SIWES Highlights",
    category: "Report website",
    description: "A technical report turned into a website, with a training gallery and the full report and slides to download.",
    href: "/work/siwes-defense",
    image: { src: "/images/work/siwes-highlights.webp", alt: "SIWES Technical Report page in cream, orange and yellow" },
    filters: ["Websites", "Schools"],
    services: ["Design", "Website"],
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://aratoluwada-siwes.vercel.app",
    caseStudy: {
      sections: [
        { label: "The job", heading: "Make a report people will read.", body: "The site presents 12 weeks of industrial training in software, CAD, solar installation and an IoT build called GridWatch." },
        { label: "What it does", heading: "The story first, the files after.", body: "Visitors can walk through the work and the photo gallery, then download the full report and presentation slides if they want the detail." },
        { label: "The look", heading: "An engineering drawing with the volume up.", body: "Thick lines, technical labels and flat colour borrow from drawing sheets and suit the subject." },
      ],
    },
  },
  {
    slug: "luxecloset",
    name: "LuxeCloset",
    category: "Web app prototype",
    description: "A wardrobe app for planning outfits by the week, keeping track of laundry and getting outfit suggestions.",
    href: "/work/luxecloset",
    image: { src: "/images/work/luxecloset.webp", alt: "LuxeCloset weekly outfit planner" },
    filters: ["Web apps"],
    services: ["Product design", "Web app"],
    technologies: ["React", "Firebase", "Gemini"],
    caseStudy: {
      sections: [
        { label: "The idea", heading: "Know what is clean before you plan.", body: "Planning an outfit goes wrong when half of it is in the wash. LuxeCloset keeps the wardrobe, the laundry and the week in one place." },
        { label: "What it does", heading: "Drag clothes onto the days.", body: "The planner lays out the week and only offers items that are clean. An AI advisor can suggest an outfit from what is available." },
        { label: "Status", heading: "A working prototype.", body: "LuxeCloset is our own product experiment and is not open to the public yet." },
      ],
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** The project after `slug`, wrapping back to the first. Used for "Next project" navigation. */
export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return undefined;
  return projects[(index + 1) % projects.length];
}
