/* Aslam Barkaati page content.
   To publish a new YouTube video: paste its video ID (the part after watch?v= or youtu.be/) into "yt".
   Items with an empty "yt" show as "Coming soon". Newest articles go at the top of "articles". */
window.ASLAM = {
  ref: "https://yasershamim.com/?ref=aslam",
  socials: [
    // { label: "YouTube",   url: "" },
    // { label: "Instagram", url: "" },
    // { label: "Facebook",  url: "" },
    // { label: "X",         url: "" }
  ],
  featured: {
    title: "AI की सबसे बड़ी कहानी",
    sub: "Introduction · 3 min",
    note: "Layoffs, AI agents, robots in factories and where the money is going: 2026 in three minutes.",
    poster: "/aslam/img/intro-poster.jpg",
    yt: ""
  },
  series: {
    name: "दुनिया, हिंदुस्तान और आप",
    tagline: "The world picture, India's place in it, and what it means for you.",
    episodes: [
      { n: "01", title: "AI की असली जंग: Chips", sub: "Who is really ahead in the AI race, and why chips decide it.", yt: "" },
      { n: "02", title: "Japan इंसानों की जगह robots क्यों ला रहा है?", sub: "An ageing nation, empty factories and the robot answer.", yt: "" },
      { n: "03", title: "Data centers: AI की नई ज़मीन", sub: "Why the world is racing to build them, and where India fits.", yt: "" },
      { n: "04", title: "Deepfakes", sub: "When seeing is no longer believing.", yt: "" },
      { n: "05", title: "दुनिया का back office: Hindustan", sub: "Can India stay the world's workplace when AI does the work?", yt: "" },
      { n: "06", title: "2030 का नक़्शा", sub: "The jobs, skills and countries that will matter by 2030.", yt: "" }
    ]
  },
  reels: [
    { title: "दुनिया की सबसे बड़ी कहानी", poster: "/aslam/img/reel1.jpg", yt: "" },
    { title: "इस साल के 3 बड़े बदलाव", poster: "/aslam/img/reel2.jpg", yt: "" },
    { title: "पैसा किधर जा रहा है?", poster: "/aslam/img/reel3.jpg", yt: "" }
  ],
  articles: [
    {
      slug: "ai-ki-sabse-badi-kahani",
      title: "AI की सबसे बड़ी कहानी: 2026 में असल में क्या बदला",
      excerpt: "1,64,000 से ज़्यादा टेक नौकरियाँ गईं, AI एजेंट्स ने असली काम सँभाले और रोबोट फ़ैक्ट्री तक पहुँच गए। लेकिन हर बदलाव की एक दूसरी तस्वीर भी होती है।",
      date: "23 Dec 2026",
      read: "5 min",
      tag: "AI · Jobs"
    }
  ]
};
