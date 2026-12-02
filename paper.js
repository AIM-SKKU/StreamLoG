window.PAPER = {
  themeColor: "#072A60", 
  title: "Revisiting Compact Streaming Video Memory: Preserving Both Past and Present",
  tagline: "StreamLoG keeps a compact record of every past frame. When recent frames give little evidence for an answer, it looks back.",
  titleBackdrop: {
    style: "research",
    image: "assets/streamlog-memory.webp"
  },
  lab: {
    name: "AIM Lab", institution: "Sungkyunkwan University", url: "https://aim.skku.edu/",
    logo: "assets/aim-mark.png", logoDark: "assets/aim-mark-dark.png",
    landmark: "assets/myeongnyundang.webp"
  },
  authors: [
    { name: "Hongyeob Kim", affiliations: [1], url: "https://redleaf-kim.github.io/" },
    { name: "Seunggyu Kim", affiliations: [1], url: "https://georgek1205.github.io/" },
    { name: "Suyeon Hwang", affiliations: [1], url: "https://syhwang1231.github.io/" },
    { name: "Tae-Hyun Oh", affiliations: [2], url: "https://ami.kaist.ac.kr/members/tae-hyun-oh" },
    { name: "Sungeun Hong", affiliations: [1], note: "*", url: "https://www.csehong.com/" }
  ],
  affiliations: [
    { name: "Sungkyunkwan University", logo: "assets/skku-emblem.png", url: "https://www.skku.edu/", round: true, height: 2.5 },
    { name: "KAIST", logo: "assets/kaist-logo.png", url: "https://www.kaist.ac.kr/", height: 1.35 }
  ],
  authorNote: "* Corresponding author",
  venue: {},
  resources: [
    { label: "Paper", icon: "paper", url: "https://arxiv.org/abs/2611.38573", primary: true },
    { label: "Code", icon: "code", url: "https://github.com/AIM-SKKU/StreamLoG" }, 
    { label: "Poster", icon: "poster", url: "" },
    // { label: "BibTeX", icon: "link", url: "#citation" }
  ],
  relatedWorksHeading: "Related research",
  relatedWorks: [
    { title: "Question-Aware Gaussian Experts for Audio-Visual Question Answering", venue: "CVPR 2025", url: "https://aim-skku.github.io/QA-TIGER/" },
    { title: "RA-Touch: Retrieval-Augmented Touch Understanding with Enriched Visual Data", venue: "ACM MM 2025", url: "https://aim-skku.github.io/RA-Touch/" },
  ],
  heroFigures: [
    {
      label: "State change",
      heading: "Figure 1. Is it day or night?",
      comparison: {
        autoplay: true,
        caption: "At the end of the drive, “night” is the right answer for the road ahead. If we ask about the start of the drive at that same moment, can the model still answer “day”?",
        left: { image: "assets/day.jpg", label: "Earlier · Day", answer: "Day", alt: "The road in daylight at the start of the drive." },
        right: { image: "assets/night.jpg", label: "Later · Night", answer: "Night", alt: "The road at night, illuminated by a streetlight." }
      }
    },
    {
      label: "Trade-off",
      image: "assets/figure-2.webp",
      alt: "At the second query, StreamLoG scores 47.5% on the current state and 47.3% on the prior state. ReKV scores 33.2% and 48.4%, respectively.",
      heading: "Figure 2. How well do models answer each question?",
      caption: "On SCE with LLaVA-OneVision-7B, StreamLoG nearly matches ReKV on the earlier state (47.3% vs. 48.4% accuracy) and scores higher on the current state (47.5% vs. 33.2%)."
    }
  ],
  sectionFiles: [
    "sections/motivation.js",
    "sections/abstract.js",
    "sections/method.js",
    "sections/results.js",
    "sections/citation.js"
  ]
};
