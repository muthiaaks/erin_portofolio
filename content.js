/*
  Site content for Erin's portfolio. Edit this file to change any text on the page.

  Inline formatting inside text fields:
    **bold**        -> bold
    *italic*        -> serif italic accent
    ==highlight==   -> pink highlighter (use once per page)

  Images: each item in `images` shows a placeholder until you add `src` (and `alt`).
    { size: "wide", src: "images/app.jpg", alt: "Home screen of the app" }
  Sizes: full, wide, tall, half, third.
*/
window.CONTENT = {
  site: {
    title: "Erin · Muthia Khaerinah S.",
    description: "Muthia Khaerinah S. (Erin), project manager who also designs and codes iOS apps. Apple Developer Academy, Bali."
  },

  person: {
    name: "Muthia Khaerinah S.",
    nickname: "Erin",
    email: "muthiak94@gmail.com",
    linkedin: "https://www.linkedin.com/in/muthia-khaerinah-s",
    github: "https://github.com/muthiaaks",
    instagram: "https://www.instagram.com/muthiaaks",
    city: "Bali, Indonesia",
    timezone: "Asia/Makassar", // Bali runs on WITA (UTC+8)
    availability: "Open to PM roles from Dec 2026",
    openTo: "Bali, Jakarta, remote or abroad",
    cv: "erin-cv.pdf" // download button shows when set
  },

  nav: [
    { label: "Projects", href: "#showcase" },
    { label: "Work", href: "#work" },
    { label: "Approach", href: "#approach" }
  ],
  navCta: { label: "Reach out", href: "#contact" },

  hero: {
    tagline: "Project manager who also designs and codes. I keep teams, plans and timelines on track, from first idea to launch day.",
    milestones: ["Research", "Plan", "Build", "Launch"]
  },

  intro: "I'm **Erin**, a Management graduate building iOS apps at ==*Apple Developer Academy*== as project manager, designer and front-end engineer. I've worked at Grab, the Ministry of Finance and Telkom Indonesia, and coordinated international programs and events.",

  // Project showcase carousel. Order = order on the page. Add `src`/`alt` to an image to replace its placeholder.
  showcase: {
    label: "Project showcase",
    aside: "Drag, swipe or use the arrows",
    items: [
      { category: "iOS app", title: "Senara", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "PM, design & front end · Team of 5 · 9 to 12 weeks", text: "An iOS app that teaches blind people to play guitar chords, using the camera and voice detection. Our first design failed when 4 to 6 blind users tested it, so we rebuilt the flow and made the voice guidance faster. *We came to build apps, but we ended up learning to listen.*", links: [{ label: "Try on TestFlight", href: "https://testflight.apple.com/join/5jKJfXB2" }, { label: "Instagram", href: "https://www.instagram.com/senara_app" }], image: { src: "images/senara.jpg", alt: "Senara chord screens on two landscape iPhones" } },
      { category: "iOS app", title: "Strice", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "Solo project · research, design, ML & code", text: "An iOS app that uses machine learning to check a company's financial health and predict its next-day stock price.", image: { src: "images/strice.jpg", alt: "Strice forecast screen on an iPhone" } },
      { category: "iOS app", title: "Rupa", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "Design & front end", text: "An iOS app that brings Indonesian paintings to life with narration, sound and haptics.", image: { src: "images/rupa.jpg", alt: "Rupa screens narrating the painting Sang Dalang" } },
      { category: "iOS app", title: "KIDA", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "Design", text: "An AI app that turns everyday objects into talking companions, so children can learn by asking questions.", image: { src: "images/kida.jpg", alt: "KIDA screens turning a water bottle into a talking character" } },
      { category: "iOS app", title: "ParPair", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "Design", text: "An iOS app that helps parents log their baby's feeding, sleep, diapers and activities in one place.", image: { src: "images/parpair.jpg", alt: "ParPair home screen on an iPhone" } },
      { category: "iOS app", title: "Pastie", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "Design & front end", text: "An iOS app with a timer that helps you cook each type of pasta just right.", links: [{ label: "GitHub", href: "https://github.com/muthiaaks/Pastie" }], image: { src: "images/pastie.jpg", alt: "Pastie pasta timer on an iPhone" } }
    ]
  },

  work: {
    label: "Selected work",
    range: "2023 to now",
    projects: [
      {
        org: "Apple Developer Academy",
        status: "progress",
        dates: "Feb 2026 to now",
        role: "Learner · PM, design & front end",
        text: "At **Apple Developer Academy, Binus Bali**, I've built six iOS apps, switching between project manager, designer and front-end engineer depending on what the team needed. I've worked on every stage: research, design, prototyping, coding and testing.",
        milestones: { labels: ["Research", "Design", "Prototype", "Test"], progress: 66.6 },
        images: [
          { size: "wide", src: "images/ada-senara-demo.jpg", alt: "Erin presenting Senara on stage with her team" },
          { size: "tall", src: "images/ada-senara-booth.jpg", alt: "Erin at the Senara exhibition booth with a guitar" },
          { size: "half", src: "images/ada-kida-pitch.jpg", alt: "Erin pitching KIDA in front of the class" },
          { size: "half", src: "images/ada-senara-team.jpg", alt: "Senara team with guests who tested the app" },
          { size: "half", src: "images/ada-studio.jpg", alt: "Erin and teammates working in the Academy studio" },
          { size: "half", src: "images/ada-rupa-team.jpg", alt: "Rupa team at Apple Developer Academy, Binus Bali" },
          { size: "full", src: "images/ada-cohort.jpg", alt: "Apple Developer Academy Bali cohort at the Independence Day celebration" }
        ]
      },
      {
        org: "IISMA Alumni Club",
        status: "shipped",
        dates: "2025 to 2026",
        role: "Operations & Logistics Manager",
        text: "For the **IISMA Alumni Club**, I ran operations for social activities that kept alumni connected across regions of Indonesia. I owned the timelines, split the tasks, and planned for what could go wrong on the day.",
        milestones: { labels: ["Timeline", "Tasks", "Contingency", "Event day"], progress: 100 }
      },
      {
        org: "Grab",
        status: "shipped",
        dates: "Oct to Dec 2025",
        role: "Marketing & Commercial Support Coordinator",
        text: "At **PT Grab Teknologi Indonesia**, I guided users and driver-partners through Grab's products and programs, hit a daily target of at least 10 new registered users, and solved customer and operational issues as they came up."
      }
    ],
    earlier: {
      label: "Earlier",
      items: [
        { title: "ASEAN Universities Exhibition and Forum", text: "Student representative. Presented Universitas Muslim Indonesia's programs and culture to international visitors.", date: "Feb 2025" },
        { title: "Asia World Model United Nations X, Kuala Lumpur", text: "Documentation team. Captured and organised event highlights, photos and content.", date: "Feb 2025" },
        { title: "University of Malaya Halal Research Centre", text: "Research intern. Digitised physical records into web systems, accurately and confidentially.", date: "Dec 2024" },
        { title: "Ministry of Finance Indonesia", text: "Intern, Makassar Treasury. Checked payment orders, compiled the first-semester financial report and wrote its bulletin.", date: "Jun to Aug 2024" },
        { title: "International Summer Camp, UMI", text: "Committee. Coordinated cultural exchange and logistics for participants from Universiti Malaya.", date: "Jul 2024" },
        { title: "PT Telkom Indonesia", text: "Customer care intern. Resolved inquiries and validated data for 300+ customers.", date: "Jun to Aug 2023" }
      ]
    }
  },

  approach: {
    label: "Approach",
    aside: "How I work",
    headline: "A timeline first, an owner for every task, a weekly check-in, and a *plan B*.",
    // value is counted up on scroll; keep it a number with an optional suffix like + or %
    results: [
      { value: "6", text: "iOS apps built at Apple Developer Academy, from research to testing" },
      { value: "300+", text: "Customers served and validated during my Telkom internship" },
      { value: "3.94", text: "GPA out of 4.00, Management, Universitas Muslim Indonesia" }
    ],
    services: [
      { title: "Timelines & logistics", text: "Turning a big project or event into a schedule the whole team can follow, all the way to the day itself.", tags: ["Timelines", "Task distribution", "Contingency planning"] },
      { title: "Product development", text: "Working with designers and developers from research to testing, so the product answers real user needs.", tags: ["User research & testing", "Figma & Miro", "Swift & SwiftUI"] },
      { title: "Cross-cultural teams", text: "Studying in Indonesia and Malaysia, and building apps with teammates from 20+ countries at the Academy, taught me to keep mixed teams aligned in plain English.", tags: ["Stakeholder coordination", "Public speaking", "English, DET 135/160"] }
    ]
  },

  skills: {
    label: "Skills & tools",
    aside: "What I bring to a team",
    groups: [
      { title: "Project management", items: ["Timelines & milestones", "Task distribution", "Contingency planning", "Stakeholder coordination"] },
      { title: "Product & design", items: ["User research", "Usability testing", "Prototyping", "UI/UX design"] },
      { title: "Engineering", items: ["Swift & SwiftUI", "iOS front end", "Machine learning basics (Strice)"] },
      { title: "Tools", items: ["Figma", "Miro", "Xcode"] },
      { title: "Languages", items: ["Bahasa Indonesia, native", "English, DET 135/160"] }
    ]
  },

  recognition: {
    label: "Education & recognition",
    range: "2021 to 2025",
    columns: [
      [
        { title: "Universitas Muslim Indonesia", text: "Bachelor of Management, GPA 3.94/4.00", date: "2021 to 2025" },
        { title: "IISMA 2024 Awardee, Universiti Kebangsaan Malaysia", text: "Student exchange, Economics and Management", date: "Oct 2024 to Feb 2025" },
        { title: "Pertukaran Mahasiswa Merdeka 3, Universitas Sriwijaya", text: "Student exchange, Management", date: "Aug to Dec 2023" }
      ],
      [
        { title: "Author & presenter", text: "6th International Conference on Halal, Universiti Malaya", date: "Nov 2024" },
        { title: "Author & presenter", text: "International Student Symposium, UMI International Office", date: "Jul 2024" },
        { title: "2nd runner up", text: "National Business Plan Competition, Universitas Sriwijaya", date: "Nov 2023" },
        { title: "Product Management course", text: "Rakamin Academy", date: "Sep 2022" }
      ]
    ]
  },

  contact: {
    headline: "Feel free to say hi. Let's *connect*.",
    copyLabel: "Copy email",
    linkLabel: "LinkedIn",
    githubLabel: "GitHub",
    instagramLabel: "Instagram",
    cvLabel: "Download CV"
  },

  footer: {
    copyright: "© 2026 Muthia Khaerinah S."
  }
};
