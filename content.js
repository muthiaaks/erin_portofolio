/*
  Site content for Erin's portfolio. Edit this file to change any text on the page.

  Inline formatting inside text fields:
    **bold**        -> bold
    *italic*        -> serif italic accent
    ==highlight==   -> pink highlighter (use once per page)

  Images: each item in `images` shows a placeholder until you add `src` (and `alt`).
    { size: "wide", src: "images/app.jpg", alt: "Home screen of the app" }
  Sizes: full, wide, tall, half, third.

  Case study pages: each showcase item with a `slug` opens project.html?p=<slug> when its card is clicked.
  Add `details` to fill that page (all fields optional):
    details: {
      summary: "Longer intro than the card text",
      facts: [["When", "Sep 2026 · 9 weeks"], ["Tools", "SwiftUI"]],   // replaces the default fact rows (type, year, where, role)
      sections: [{ kicker: "Problem", title: "...", text: ["paragraph", "paragraph"], list: ["bullet"], images: [ ... ] }]
    }
    In case study images, add fit: "contain" to show the whole image (screens, logos) instead of cropping it.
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
    cv: "erin-cv.pdf" // download button shows when set
  },

  nav: [
    { label: "Projects", href: "#showcase" },
    { label: "Work", href: "#work" },
    { label: "Approach", href: "#approach" },
    { label: "Skills", href: "#skills" }
  ],
  navCta: { label: "Reach out", href: "#contact" },

  hero: {
    tagline: "Project manager who also designs and codes. I keep teams, plans and timelines on track, from first idea to launch day.",
    milestones: ["Research", "Plan", "Build", "Launch"]
  },

  intro: "I'm **Erin**, a Financial Management graduate building iOS apps at ==*Apple Developer Academy*== as project manager, designer and front-end engineer. I've worked at Grab, the Ministry of Finance and Telkom Indonesia, and coordinated international programs and events.",

  // Project showcase carousel. Order = order on the page. Add `src`/`alt` to an image to replace its placeholder.
  showcase: {
    label: "Project showcase",
    aside: "Drag, swipe or use the arrows",
    items: [
      { slug: "senara", category: "iOS app", title: "Senara", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "Team of 5 · 9 weeks", text: "An iOS app that teaches blind and low-vision beginners guitar chords by voice. Co-project manager, UI/UX designer and front-end developer.", links: [{ label: "Try on TestFlight", href: "https://testflight.apple.com/join/5jKJfXB2" }, { label: "Instagram", href: "https://www.instagram.com/senara_app" }], image: { src: "images/senara.jpg", alt: "Senara chord screens on two landscape iPhones" },
        details: {
          summary: "An iOS app that helps blind and low-vision beginners learn guitar chords independently, through spoken instructions, camera-based hand checks and audio analysis of each strum.",
          facts: [["Who it's for", "Blind and low-vision guitar beginners"], ["Team", "5 members"], ["Role", "Co-project manager, UI/UX designer, front-end developer"], ["When", "Sep to Nov 2026 · 9 weeks"], ["Where", "Apple Developer Academy, Binus Bali"], ["Tools", "SwiftUI, Core ML, Vision, AVFoundation, Speech"]],
          sections: [
            { kicker: "Why", title: "Guitar learning relies on sight", text: ["The project started from a broader question: how can blind people enjoy entertainment independently? Learning guitar stood out as a clear gap. Chord diagrams, video lessons and teachers pointing at the fretboard are all visual.", "Without real-time feedback, a blind learner cannot confirm whether a finger is on the right string or fret, or whether a string is muted. Most depend on a sighted teacher to check."] },
            { kicker: "What", title: "A voice-guided chord coach", list: [
              "**Spoken instructions** describe each finger position by touch, for example \"index finger, string 2, fret 1\".",
              "**Camera check:** Core ML models locate the guitar neck and read the hand shape, then give one correction at a time.",
              "**Sound check:** the microphone analyses the strum and reports which strings ring clearly.",
              "**Hands-free navigation** through VoiceOver and Senara's own Voice Command, since both hands stay on the guitar.",
              "25 chords across 7 chord families, available in Indonesian and English."
            ], images: [
              { size: "full", src: "images/senara-banner.jpg", alt: "Senara banner: learn guitar by sound, with the chord family picker", fit: "contain" },
              { size: "full", src: "images/senara-practice.jpg", alt: "Senara practice screen over a player holding a C major chord", fit: "contain" }
            ] },
            { kicker: "How", title: "Three rounds of testing with blind users", text: ["The team reached out to a local blind community directly and ran three rounds of testing with 4 to 6 of its members. Feedback was positive overall and highlighted two improvements. First, the coach's voice, which the team had considered fast, was too slow for people who use VoiceOver daily. Second, camera calibration needed to be smoother.", "In response, voice speed became a setting on the first onboarding screens, and the camera setup step was refined before the next round of testing."] },
            { kicker: "Contribution", title: "Role in the team", list: [
              "Co-managed a team of 5, owning sprint planning and the project timeline from ideation through refinements after each testing round",
              "Led the pitch and demo day presentation",
              "Designed the app flow and screens for VoiceOver and Voice Command use",
              "Developed the SwiftUI front end",
              "Ran testing sessions with blind users at a local blind community"
            ] },
            { kicker: "Outcome", title: "Submitted to the App Store", text: ["Senara is available on TestFlight and has been submitted to the App Store. It was presented at the Academy's demo day and exhibition, where guests tried it hands-on and responded warmly. Feedback from blind users and from sighted beginners has been positive."], images: [
              { size: "wide", src: "images/ada-senara-demo.jpg", alt: "Erin presenting Senara on stage with her team" },
              { size: "tall", src: "images/ada-senara-booth.jpg", alt: "Erin at the Senara exhibition booth with a guitar" },
              { size: "full", src: "images/ada-senara-team.jpg", alt: "Senara team with guests who tested the app" }
            ] }
          ]
        }
      },
      { slug: "strice", category: "iOS app", title: "Strice", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "Solo project · research, design, ML & code · 2 weeks", text: "An iOS app that uses machine learning to check a company's financial health and predict its next-day stock price.", image: { src: "images/strice.jpg", alt: "Strice forecast screen on an iPhone" },
        details: {
          summary: "An iOS app that uses machine learning to rate a company's financial health and forecast its next-day stock return, built for two Indonesian stocks: BBCA and TLKM.",
          facts: [["Who it's for", "Beginner investors"], ["Team", "Solo project"], ["Role", "Research, design, machine learning and iOS development"], ["When", "Sep 2026 · 2 weeks"], ["Where", "Apple Developer Academy, Binus Bali"], ["Tools", "Create ML, Core ML, SwiftUI, Python"]],
          sections: [
            { kicker: "Why", title: "A familiar domain for a new skill", text: ["With a background in management and finance, the project used a familiar domain as a way to learn machine learning. Choosing a known problem kept the focus on the new part: building, evaluating and shipping models with Create ML and Core ML."] },
            { kicker: "What", title: "Three models on one screen", list: [
              "**Health check:** a classifier reads 7 values from the latest financial statement (assets, liabilities, equity, sales, book value and two valuation ratios) and returns Healthy or Unhealthy. It reached 97% accuracy on held-out data.",
              "**Next-day forecast:** one regression model per company turns the last 61 trading days into 16 price features and predicts the next day's return, with a typical error of 1.2 to 1.3%.",
              "**Live prices:** the app fetches daily prices and falls back to bundled data when offline."
            ], images: [
              { size: "half", src: "images/strice-home.jpg", alt: "Strice home screen with a BBCA next-day forecast and health badge", fit: "contain" },
              { size: "half", src: "images/strice-financials.jpg", alt: "Strice financial statement input screen", fit: "contain" }
            ] },
            { kicker: "How", title: "From dataset to device", text: ["Datasets were prepared in Python from historical financial statements and daily prices, trained in Create ML, and evaluated on a held-out period from 2023 onward. The app recomputes every feature in Swift the same way as in training, checked with parity tests against the training data.", "Because a stock's daily movement is roughly the size of the model's error, the forecast is presented as information, not advice. The error range and data dates are one tap away, and a disclaimer stays on the home screen."] },
            { kicker: "Contribution", title: "Solo, end to end", list: [
              "Prepared the datasets in Python from historical financial statements and daily stock prices",
              "Trained and evaluated one classification and two regression models in Create ML",
              "Designed and built the SwiftUI app, with parity tests to match on-device features to the training data"
            ] },
            { kicker: "Outcome", title: "A first step into machine learning", text: ["Strice was the first machine learning project in this portfolio and a challenging one, built end to end in two weeks and reviewed by Academy mentors. It led to a continuing interest in AI and machine learning, an area of ongoing study."] }
          ]
        }
      },
      { slug: "rupa", category: "iOS app", title: "Rupa", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "Design & front end · 6 weeks", text: "An iOS app that brings Indonesian paintings to life with narration, sound and haptics.", links: [{ label: "Try on TestFlight", href: "https://testflight.apple.com/join/zE6mmyXq" }], image: { src: "images/rupa.jpg", alt: "Rupa screens narrating the painting Sang Dalang" },
        details: {
          summary: "An AR museum companion that turns Indonesian paintings into immersive stories, with narration, music, sound and haptic feedback.",
          facts: [["Who it's for", "Self-guided museum visitors"], ["Team", "5 members"], ["Role", "UI/UX designer, front-end developer"], ["When", "Jul to Aug 2026 · 6 weeks"], ["Where", "Apple Developer Academy, Binus Bali"], ["Tools", "SwiftUI, SwiftData, ARKit, RealityKit, Core Haptics, AVFoundation"]],
          sections: [
            { kicker: "Why", title: "Visitors want the story", text: ["On 30 July 2026, the team visited Museum Pasifika in Bali and interviewed 10 to 20 people, including foreign tourists, families, museum staff and the museum's management. A clear pattern emerged: visitors wanted the story behind each painting, but self-guided visitors usually read the label and move on.", "The team set out to share those stories without replacing the physical visit or adding more text to read, so that visitors discover each painting for themselves."], images: [
              { size: "full", src: "images/rupa-team-museum.jpg", alt: "Rupa team at Museum Pasifika during the research visit" }
            ] },
            { kicker: "What", title: "Scan a painting, enter its story", text: ["Visitors point their phone at a painting, such as **Sang Dalang** by Basoeki Abdullah. Rupa recognises it and opens an experience in which characters and details come alive in AR, with narration, music and haptics timed to the story. Captions and audio descriptions support accessibility."], images: [
              { size: "tall", src: "images/rupa-detected.jpg", alt: "Rupa detecting the painting Sang Dalang in AR", fit: "contain" },
              { size: "tall", src: "images/rupa-story.jpg", alt: "Rupa story card telling the history of Sang Dalang", fit: "contain" }
            ] },
            { kicker: "How", title: "Tested on site at Museum Pasifika", text: ["On 19 August 2026, the team returned to Museum Pasifika to test the AR prototype with visitors in front of the real paintings. Testers reported that they could feel the emotion of each painting. They also found it tiring to hold the phone up for long. The team shortened each experience to reduce that strain while keeping its emotional impact."], images: [
              { size: "third", src: "images/rupa-testing-day.jpg", alt: "Rupa team at Museum Pasifika on the testing day" },
              { size: "wide", src: "images/rupa-team-gallery.jpg", alt: "Rupa team inside a Museum Pasifika gallery" }
            ] },
            { kicker: "Contribution", title: "Role in the team", list: [
              "Owned the visual and interaction design across the app, from the gallery-inspired interface to the pacing of each story",
              "Developed front-end screens in SwiftUI",
              "Took part in the visitor interviews and on-site user testing at Museum Pasifika"
            ] },
            { kicker: "Outcome", title: "Released on TestFlight", text: ["Rupa is available on TestFlight for visitors to try."], images: [
              { size: "full", src: "images/rupa-poster.jpg", alt: "Rupa poster with the app screens and team" }
            ] }
          ]
        }
      },
      { slug: "kida", category: "iOS app", title: "KIDA", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "Design · 2 weeks", text: "An AI app that turns everyday objects into talking companions, so children can learn by asking questions.", image: { src: "images/kida.jpg", alt: "KIDA screens turning a water bottle into a talking character" },
        details: {
          summary: "An AI-powered iOS app that turns everyday objects into talking characters, so children can learn about the world around them by asking questions.",
          facts: [["Who it's for", "Children"], ["Team", "5 members: 3 developers, 2 designers"], ["Role", "UI/UX designer"], ["When", "Jul 2026 · 2 weeks"], ["Where", "Apple Developer Academy, Binus Bali"], ["Tech", "ARKit, Core ML (SAM 2.1), Vision, Speech, ElevenLabs"]],
          sections: [
            { kicker: "Why", title: "Turning curiosity into conversation", text: ["Children ask questions about the things around them. KIDA explores what happens when those objects can answer, turning a cup or a water bottle into a character a child can talk to and learn from.", "The team organised its early research findings in an affinity map to decide what the experience should focus on."] },
            { kicker: "What", title: "Any object can talk", list: [
              "**Tap to select:** the child taps an object and on-device segmentation isolates its shape.",
              "**A face appears:** ARKit places animated eyes and a mouth on the real object, with different expressions.",
              "**Ask anything:** children ask by voice or by typing. The object answers in its own personality and voice, with the mouth moving as it speaks, and answers also appear as text.",
              "**Collection:** each object the child meets is saved to a personal collection."
            ] },
            { kicker: "How", title: "Real-time feel over raw accuracy", text: ["During exploration, the team found that recognising an object was only part of the challenge. If the camera lagged, the voice started late, or the mouth did not match the words, the character stopped feeling alive. The team moved from bounding boxes to tap-based segmentation for a cleaner object shape, limited heavy processing to a single tap for performance, and used a more expressive voice service with Apple's built-in voice as a fallback."], images: [
              { size: "full", src: "images/kida-expressions.jpg", alt: "KIDA character eye and mouth expressions" }
            ] },
            { kicker: "Contribution", title: "Role in the team", list: [
              "Designed the end-to-end user flow, from scanning to conversation to the collection",
              "Designed the character face, eyes and mouth expressions, in Spline",
              "Co-presented the final pitch with the team"
            ] },
            { kicker: "Outcome", title: "Pitched to the cohort", text: ["KIDA was presented to the Academy cohort as a working prototype at the end of the two-week challenge."], images: [
              { size: "full", src: "images/ada-kida-pitch.jpg", alt: "Erin pitching KIDA in front of the class" }
            ] }
          ]
        }
      },
      { slug: "parpair", category: "iOS app", title: "ParPair", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "Design · 6 weeks", text: "An iOS app that helps parents log their baby's feeding, sleep, diapers and activities in one place.", image: { src: "images/parpair.jpg", alt: "ParPair home screen on an iPhone" },
        details: {
          summary: "An iOS app that helps parents and caregivers record their baby's feeding, sleep, diaper changes, activities and vaccinations in one place.",
          facts: [["Who it's for", "Parents and caregivers of babies"], ["Team", "5 members"], ["Role", "UI/UX designer"], ["When", "May to Jun 2026 · 6 weeks"], ["Where", "Apple Developer Academy, Binus Bali"], ["Tools", "Sketch, SwiftUI, SwiftData"]],
          sections: [
            { kicker: "Why", title: "Many small events, every day", text: ["Caring for a baby involves keeping track of many small events each day: feeds, naps, diaper changes, play time and upcoming vaccines. When these are kept in memory or scattered notes, patterns are hard to see and hard to share between caregivers.", "On 12 and 13 May 2026, the team interviewed three parents, including a teammate who is a parent. Two findings shaped the app: parents often split care between them, for example one on weekdays and the other on weekends, yet the tracker they used lived on one phone, so only one parent could record. They also wanted the app to give them a clear summary, not just a list of entries."], images: [
              { size: "full", src: "images/parpair-interview-board.jpg", alt: "ParPair interview synthesis board, with private notes blurred", fit: "contain" }
            ] },
            { kicker: "What", title: "One place for a baby's day", list: [
              "**Home:** the baby's profile, one-tap quick actions for feeding, sleep, diapers and activities, and a summary of the latest of each",
              "**Detailed entries:** each log can be edited with more detail, such as breastfeeding, formula, pumped milk or solid foods",
              "**Timeline:** every entry of the day in order, browsable by date",
              "**Growth:** shortcuts to upcoming vaccines and developmental milestones"
            ], images: [
              { size: "tall", src: "images/parpair-home.jpg", alt: "ParPair home screen with the baby profile, quick actions and summary insights", fit: "contain" },
              { size: "tall", src: "images/parpair-timeline.jpg", alt: "ParPair log history showing the day's entries in order", fit: "contain" }
            ] },
            { kicker: "How", title: "A consistent, color-coded system", text: ["Each type of log has its own accent color (red for feeding, purple for sleep, green for diapers and orange for activities), defined for both light and dark mode, alongside a simple SF Pro type scale. Every entry is designed to take only a few taps, with sensible defaults for times and amounts.", "The brand went through several logo concepts before settling on a heart-shaped mark with the tagline \"Syncing Care\"."] },
            { kicker: "Contribution", title: "Role in the team", list: [
              "Designed the end-to-end user flow for logging and reviewing a baby's day",
              "Designed screens in Sketch for the trackers, timeline, vaccines and diary",
              "Contributed to the team's color system and logo exploration"
            ] }
          ]
        }
      },
      { slug: "pastie", category: "iOS app", title: "Pastie", org: "Apple Developer Academy, Binus Bali", year: "2026", role: "Design & front end · 2 weeks", text: "An iOS app with a timer that helps you cook each type of pasta just right.", links: [{ label: "GitHub", href: "https://github.com/muthiaaks/Pastie" }], image: { src: "images/pastie.jpg", alt: "Pastie pasta timer on an iPhone" },
        details: {
          summary: "An iOS timer app that helps home cooks cook each type of pasta for the right amount of time.",
          facts: [["Who it's for", "Home cooks"], ["Team", "3+ members"], ["Role", "Designer and front-end developer"], ["When", "May 2026 · 2 weeks"], ["Where", "Apple Developer Academy, Binus Bali"], ["Tools", "Sketch, SwiftUI, Xcode"]],
          sections: [
            { kicker: "Why", title: "Each pasta has its own timing", text: ["Different pasta shapes need different cooking times, which are easy to forget in the middle of cooking."] },
            { kicker: "What", title: "Pick a pasta, start the timer", text: ["Users choose a pasta brand and shape, get quick cooking tips while the water boils, then start a countdown set to that pasta's cooking time."], images: [
              { size: "tall", src: "images/pastie-select.jpg", alt: "Pastie screen for choosing a pasta brand and shape", fit: "contain" },
              { size: "tall", src: "images/pastie-timer.jpg", alt: "Pastie timer counting down 10 minutes for spaghetti", fit: "contain" }
            ] },
            { kicker: "How", title: "A first coding project", text: ["Pastie was the first coding project at the Academy. The flow was planned with low-fidelity wireframes in Sketch, then built in SwiftUI in two weeks. It laid the foundations in Swift and SwiftUI used in later projects."] },
            { kicker: "Contribution", title: "Role in the team", list: [
              "Designed the wireframes and interface for pasta selection and the timer",
              "Developed the front end in SwiftUI",
              "Set up and maintained the project repository on GitHub"
            ] }
          ]
        }
      }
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
