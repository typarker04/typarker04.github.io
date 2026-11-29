// ─────────────────────────────────────────────────────────────
// Edit this file to change what appears on the site.
// Everything in [brackets] is a placeholder. Replace it, or delete
// the whole entry. Add or remove entries freely; the page adapts.
// ─────────────────────────────────────────────────────────────
window.CONTENT = {
  name: "Tyler Parker",
  tagline: "[One sentence: what you study or do, and what you're curious about.]",

  // Short paragraph(s) under your name. Keep it human.
  about: [
    "[Two or three sentences about your background and what you're working toward. This page is a companion to my resume, so focus on the story behind the bullet points.]"
  ],

  // Shown in the header. Remove any you don't want.
  links: [
    { label: "Email",    href: "mailto:trparker@wisc.edu" },
    { label: "GitHub",   href: "https://github.com/typarker04" },
    { label: "LinkedIn", href: "[https://linkedin.com/in/your-handle]" },
    { label: "Resume",   href: "[files/resume.pdf]" }
  ],

  experience: [
    {
      dates: "2025 – Present",
      title: "[Job title]",
      org: "[Company]",
      place: "[City, ST]",
      body: "[What you did and what changed because of it. One or two sentences; the resume has the bullets.]"
    },
    {
      dates: "2024 – 2025",
      title: "[Job title]",
      org: "[Company]",
      place: "[City, ST]",
      body: "[What you did and what you learned.]"
    }
  ],

  projects: [
    {
      year: "2025",
      name: "[Project name]",
      body: "[What it is, why you made it, and what you used.]",
      links: [
        { label: "Code", href: "https://github.com/typarker04" }
      ]
    },
    {
      year: "2024",
      name: "[Project name]",
      body: "[What it is, why you made it, and what you used.]",
      links: []
    }
  ],

  // Outside of work. A name and a line each.
  interests: [
    { name: "[Running]",     body: "[A line about it: a favorite route, a goal, how you got into it.]" },
    { name: "[Hiking]",      body: "[A line about it.]" },
    { name: "[Something]",   body: "[A line about it.]" }
  ],

  // Latest activity pulled from strava-latest.json (updated by the
  // GitHub Action). Set to false to hide it.
  showStrava: true,

  // Footer note. Delete the line to hide it.
  footer: "Set in Newsreader. No tracking, no cookies."
};
