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
    description: "Muthia Khaerinah S. (Erin), project management at Apple Developer Academy, Bali."
  },

  person: {
    name: "Muthia Khaerinah S.",
    nickname: "Erin",
    email: "muthiak94@gmail.com",
    linkedin: "https://www.linkedin.com/in/muthia-khaerinah-s",
    city: "Bali",
    timezone: "Asia/Makassar" // Bali runs on WITA (UTC+8)
  },

  nav: [
    { label: "Projects", href: "#showcase" },
    { label: "Work", href: "#work" },
    { label: "Approach", href: "#approach" }
  ],
  navCta: { label: "Reach out", href: "#contact" },

  hero: {
    tagline: "Project management at Apple Developer Academy, Bali. I keep plans, people and timelines moving toward launch day.",
    milestones: ["Research", "Plan", "Build", "Launch"]
  },

  intro: "I'm **Erin**, a management graduate based in Bali. I've coordinated teams from more than 20 countries, from iOS apps to events on the ground, and I care most about getting a plan safely to ==*launch day*==.",

  // Project showcase carousel. Order = order on the page. Add `src`/`alt` to an image to replace its placeholder.
  showcase: {
    label: "Project showcase",
    aside: "Drag, swipe or use the arrows",
    items: [
      { category: "iOS app", title: "[App name]", org: "Apple Developer Academy, Binus Bali", year: "2026", text: "[One line on what the app does and Erin's role in building it.]", image: { placeholder: "App screens · 4:5" } },
      { category: "Event operations", title: "Alumni activities across Indonesia", org: "IISMA Alumni Club", year: "2025 to 2026", text: "Timelines, task distribution and contingency plans for social activities in several regions.", image: { placeholder: "Event photo · 4:5" } },
      { category: "Research", title: "International Conference on Halal", org: "Academy of Islamic Studies, Universiti Malaya", year: "2024", text: "Author and presenter at the 6th conference on halal policy, culture and sustainability.", image: { placeholder: "Presentation photo · 4:5" } },
      { category: "Report & bulletin", title: "Semester I 2024 bulletin", org: "Ministry of Finance, Makassar Treasury", year: "2024", text: "Compiled the first-semester financial report and created a bulletin of the office's achievements.", image: { placeholder: "Bulletin cover · 4:5" } },
      { category: "Representation", title: "ASEAN Universities Exhibition and Forum", org: "Universitas Muslim Indonesia", year: "2025", text: "Represented UMI and promoted its programs, student life and culture to international visitors.", image: { placeholder: "Exhibition booth · 4:5" } },
      { category: "Competition", title: "National Business Plan Competition", org: "Entrepreneur In Team, Universitas Sriwijaya", year: "2023", text: "Wrote and pitched a business plan that placed 2nd runner up.", image: { placeholder: "Pitch day · 4:5" } }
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
        role: "Learner, Project Management",
        text: "At **Apple Developer Academy, Binus Bali**, I build iOS apps in Swift and SwiftUI with teammates from more than 20 countries. I work across the whole cycle: user research, UI/UX design, prototyping, testing and the next round of improvements.",
        milestones: { labels: ["Research", "Design", "Prototype", "Test"], progress: 66.6 },
        images: [
          { size: "wide", placeholder: "App screenshot · 16:10" },
          { size: "tall", placeholder: "iPhone screen · portrait" },
          { size: "half", placeholder: "Research or workshop photo · 16:10" },
          { size: "half", placeholder: "Prototype or test session · 16:10" }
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
    headline: "Clear owners, honest timelines, and a plan B *before* the day.",
    // value is counted up on scroll; keep it a number with an optional suffix like + or %
    results: [
      { value: "20+", text: "Countries represented in my Apple Developer Academy cohort" },
      { value: "300+", text: "Customers served and validated during my Telkom internship" },
      { value: "3.94", text: "GPA out of 4.00, Management, Universitas Muslim Indonesia" }
    ],
    services: [
      { title: "Timelines & logistics", text: "Breaking an event or project into dated tasks with clear owners, and preparing the backup plan early.", tags: ["Timelines", "Task distribution", "Contingency planning"] },
      { title: "Product development", text: "Working with designers and developers from research to testing, so the product answers real user needs.", tags: ["User research", "Prototyping & testing", "Swift & SwiftUI"] },
      { title: "Cross-cultural teams", text: "Studying and working in Indonesia and Malaysia taught me to keep mixed teams aligned in plain English.", tags: ["Stakeholder coordination", "Public speaking", "English, DET 135/160"] }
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
        { title: "Product Management & Digital Marketing", text: "Certificates, Rakamin Academy", date: "Sep 2022" }
      ]
    ]
  },

  contact: {
    headline: "Have a project that needs a *steady* plan? Let's talk.",
    copyLabel: "Copy email",
    linkLabel: "LinkedIn"
  },

  footer: {
    copyright: "© 2026 Muthia Khaerinah S."
  }
};
