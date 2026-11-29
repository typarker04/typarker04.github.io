// ─────────────────────────────────────────────────────────────
// Edit this file to change what appears on the site.
// Everything in [brackets] is a placeholder. Replace it, or delete
// the whole entry. Add or remove entries freely; the page adapts.
// ─────────────────────────────────────────────────────────────
window.CONTENT = {
  name: "Tyler Parker",
  tagline: "Current senior at UW-Madison studying Data Science & Econ",

  // Short paragraph(s) under your name. Keep it human.
  about: [
    " "
  ],

  // Shown in the header. Remove any you don't want.
  links: [
    { label: "Email",    href: "mailto:trparker@wisc.edu" },
    { label: "GitHub",   href: "https://github.com/typarker04" },
    { label: "LinkedIn", href: "[https://linkedin.com/in/your-handle]" },
    { label: "Resume",   href: "files/Tyler_Parker_Resume.pdf" }
  ],

  experience: [
    {
      dates: "Summer 2026",
      title: "Robotics Software Test Engineer Intern",
      org: "Locus Robotics",
      place: "Nashua, NH",
      body: "I was apart of the Advanced Products Group working on SKU classification in the picking stack. " +
            "I gained valuable experience working alongside talented engineers curating a dataset, training " +
            "evaluating baseline measurements to benchmark various models, and then training, finetuning, and integrating" +
            "with the ROS pick stack."
      
    },
    {
      dates: "Summers 2022 - 2025",
      title: "Head Lifeguard",
      org: "Brooks School Summer Programs",
      place: "North Andover, MA",
      body: "This role taught me the importance of leadership, especially when spending long periods of time with the same" + 
            "group of people day in and day out. Balancing camp logistics and fostering team cameraderie were daily parts of the job, "+
            "but I found out that developing close relationsips with the people around you makes every part of the job easier and more enjoyable."
    }
  ],

  projects: [
    {
      year: "2025 - Present",
      name: "Inventory Automate",
      body: "In collaboration with the UW Madison Tech Exploration Lab, my team was able to build an automated 3D classification system, primarily focusing on bar storage rooms. " +
            "My team and I conducted market research to get a sense on the level of demand for this type of product. Users are able to generate 3d scenes of their storage rooms, which" +
            "We then run through a classification pipeline we built from the ground up. By implementing shape filtering, clustering, and 6-dimensional classification algorithms based on " +
            "the xyz and rgb coordinates of a clustered region of point clouds. By utilizing photogrammetry and LiDAR data, we were able to achieve high accuracy on our scans which was " + 
            "conducive to business analytics and stockkeeping efficiency.",
      links: [
        {label: "Post", href: "https://lnkd.in/p/gXcNXzDs"},
        {label: "Demo", href: "fill here"}
      ]
    },
    {
      year: "Jan 2026",
      name: "NFL Matchup Predictor",
      body: "I built a logistic regression model that estimates the winner of an NFL game by comparing the exponentially weighted means of various stats." +
            "I used the nflpy api to access weekly data and compare my engineered features against one another. I trained my model on 2020-2024 season data and tested it" +
            "on the 2025 season. I was able to achieve 65% accuracy, roughly mirroring the Vegas moneyline accuracy.",
      links: [
        { label: "Code", href: "https://github.com/typarker04/nfl_game_predictor" }
      ]
    }
  ],

  // Outside of work. A name and a line each.
  interests: [
    { name: "Running",     body: "I've done the Madison Marathon twice and am aiming for qualifying for Boston in the coming years." },
    { name: "Triathlon training",      body: "I did the Maine half ironman in 2025 and want to do a full ironman in 2028." },
    { name: "Golf",   body: "Proud to say that I maintain a 5 handicap." }
  ],

  // Latest activity pulled from strava-latest.json (updated by the
  // GitHub Action). Set to false to hide it.
  showStrava: true

  // Footer note. Delete the line to hide it.
};
