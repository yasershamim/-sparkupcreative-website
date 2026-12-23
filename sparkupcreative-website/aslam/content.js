/* Aslam Barkaati page content.
   To publish a new YouTube video: paste its video ID (the part after watch?v= or youtu.be/) into "yt".
   Items with an empty "yt" show as "Coming soon". Newest articles go at the top of "articles". */
window.ASLAM = {
  ref: "https://yasershamim.com/?ref=aslam",
  // Paste each profile link inside the quotes. Buttons without a link show as "Soon".
  socials: [
    { id: "youtube",   label: "YouTube",   url: "https://www.youtube.com/@aslambarkaati" },
    { id: "instagram", label: "Instagram", url: "https://www.instagram.com/aslambarkaatisparkup/" },
    { id: "facebook",  label: "Facebook",  url: "https://www.facebook.com/profile.php?id=61596979434211" },
    { id: "x",         label: "X",         url: "https://x.com/MohdAslamA10616" }
  ],
  featured: {
    title: "The Biggest Story in the World",
    sub: "Introduction · 3 min",
    note: "Layoffs, AI agents, robots in factories and where the money is going: 2026 in three minutes.",
    poster: "/aslam/img/intro-poster.jpg",
    yt: ""
  },
  series: {
    name: "The World, India and You",
    tagline: "The world picture, India's place in it, and what it means for you.",
    episodes: [
      { n: "01", title: "The Real AI War: Chips", sub: "Who is really ahead in the AI race, and why chips decide it.", yt: "" },
      { n: "02", title: "Why Is Japan Replacing People with Robots?", sub: "An ageing nation, empty factories and the robot answer.", yt: "" },
      { n: "03", title: "Data Centres: AI's New Land", sub: "Why the world is racing to build them, and where India fits.", yt: "" },
      { n: "04", title: "Deepfakes", sub: "When seeing is no longer believing.", yt: "" },
      { n: "05", title: "India, the World's Back Office", sub: "Can India stay the world's workplace when AI does the work?", yt: "" },
      { n: "06", title: "The Map of 2030", sub: "The jobs, skills and countries that will matter by 2030.", yt: "" }
    ]
  },
  reels: [
    { title: "The biggest story in the world", poster: "/aslam/img/reel1.jpg", yt: "" },
    { title: "3 big changes this year", poster: "/aslam/img/reel2.jpg", yt: "" },
    { title: "Where is the money going?", poster: "/aslam/img/reel3.jpg", yt: "" }
  ],
  articles: [
    {
      slug: "the-biggest-story-of-2026",
      title: "The Biggest Story of 2026: What AI Really Changed",
      title_hi: "AI की सबसे बड़ी कहानी: 2026 में असल में क्या बदला",
      excerpt: "Over 164,000 tech jobs gone, AI agents doing real work and robots on factory floors. But every change has a second side too.",
      date: "23 Dec 2026",
      read: "5 min",
      tag: "AI · Jobs"
    }
  ]
};
