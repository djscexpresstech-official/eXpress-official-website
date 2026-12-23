const events = [
  {
    id: "aryavarta-5",
    number: "01",
    title: "Aryavarta 5.0",
    tag: "Flagship · Quiz & Debate · Mahabharata",
    description:
      "Aryavarta 5.0 was a flagship event that took participants on an epic journey through the world of the Mahabharata. This year's edition transformed our campus into a battleground of ideas, as departments competed in intense quizzes and electrifying debates inspired by the great epic. From the wisdom of the Pandavas to the strategies of the Kauravas, participants explored the timeless lessons and moral dilemmas presented in this ancient Indian text.",
    images: [
      { base: "/images/events/a5-1", width: 900, height: 1558 },
      { base: "/images/events/a5-2", width: 900, height: 1582 },
      { base: "/images/events/a5-3", width: 900, height: 1562 },
    ],
  },
  {
    id: "invictus-02",
    number: "02",
    title: "Invictus 02",
    tag: "Greek Mythology · Debate",
    description:
      "Invictus 02 was a Debate event on the theme of Greek Mythology. Participants engaged in thought-provoking discussions, exploring the complexities of ancient stories and their impact on modern society. The event encouraged critical thinking, effective communication, and a deeper understanding of mythology.",
    images: [
      { base: "/images/events/inv2-1", width: 900, height: 1579 },
      { base: "/images/events/inv2-2", width: 900, height: 1575 },
      { base: "/images/events/inv2-3", width: 900, height: 1586 },
      { base: "/images/events/inv2-4", width: 900, height: 1589 },
    ],
  },
  {
    id: "invictus-01",
    number: "03",
    title: "Invictus 01",
    tag: "World War · Debate",
    description:
      "Invictus 01 was a Debate event on the theme of World Wars. Participants engaged in thought-provoking discussions, exploring the complexities of historical events and their impact on society. The event encouraged critical thinking, effective communication, and a deeper understanding of history.",
    images: [
      { base: "/images/events/inv1-1", width: 900, height: 1579 },
      { base: "/images/events/inv1-2", width: 900, height: 1593 },
      { base: "/images/events/inv1-3", width: 900, height: 1582 },
      { base: "/images/events/inv1-4", width: 900, height: 1596 },
      { base: "/images/events/inv1-5", width: 900, height: 1565 },
      { base: "/images/events/inv1-6", width: 900, height: 1555 },
    ],
  },
  {
    id: "eXpl-2026",
    number: "04",
    title: "EXPL 2026",
    tag: "IPL themed · Commentary and Games",
    description:
      "EXPL 2026 was a cricket-themed event that brought the excitement of the Indian Premier League to our campus. Participants engaged in lively commentary sessions, interactive games, and thrilling cricket-related activities. The event captured the spirit of the IPL, fostering camaraderie and sportsmanship among students.",
    images: ["/images/e1.jpeg", "/images/e2.jpeg", "/images/e3.jpeg"],
  },
  {
    id: "aryavarta-4",
    number: "05",
    title: "Aryavarta 4.0",
    tag: "Flagship · Quiz & Debate",
    description:
      "Aryavarta 4.0 took participants on a thrilling journey through the era of Ancient Dynasties. This year's edition transformed our campus into a battleground of ideas, as departments competed in intense quizzes and electrifying debates inspired by the great empires of the past. From the brilliance of the Maurya Empire to the grandeur of the Gupta Empire and the valor of the Chola dynasty.",
    images: ["/images/a4-1.jpg", "/images/a4-2.jpg", "/images/a4-3.jpg"],
  },
  {
    id: "veritas",
    number: "06",
    title: "Veritas",
    tag: "Mystery & Deduction",
    description:
      "This thrilling Sherlock-inspired competition brought together teams of two from different departments for an evening of wit, drama, and mystery. From fast-paced debates to clever deduction games, students stepped into the shoes of master detectives, showcasing their sharp thinking and performance skills. The event was filled with excitement and creativity, leaving everyone entertained and inspired to embrace the art of reasoning and storytelling.",
    images: ["/images/v1.jpg", "/images/v2.jpg", "/images/v3.jpg", "/images/v4.jpg", "/images/v5.jpg"],
  },
  {
    id: "the-pilot",
    number: "07",
    title: "The Pilot: Episode 1",
    tag: "Inter-college · Sitcom Special",
    description:
      "The Pilot: Episode One was DJSCE eXpress' inter-college event that brought the world of sitcoms to life on campus. With meme battles, heated debates, and hilarious parodies, participants showcased their wit, creativity, and spontaneity across four thrilling rounds. The event was packed with laughter, iconic pop culture moments all making for an unforgettable experience that truly set the stage for what DJSCE eXpress stands for.",
    images: ["/images/pl1.png", "/images/pl2.jpg", "/images/pl3.jpg"],
  },
  {
    id: "illuminare",
    number: "08",
    title: "illuminare",
    tag: "Creativity & Ideas",
    description:
      "Illuminare was a spectacular event that brought together creativity, knowledge, and innovation. Participants engaged in enlightening discussions, showcased their talents, and participated in activities that truly illuminated minds. The event fostered learning, creativity, and intellectual growth among students.",
    images: ["/images/i1.jpg", "/images/i2.jpg", "/images/i3.jpeg"],
  },
  {
    id: "aryavarta-3",
    number: "09",
    title: "Aryavarta 3.0",
    tag: "Flagship · Quiz & Debate",
    description:
      "Aryavarta 3.0 marked the pinnacle of cultural celebration and intellectual discourse. This grand event brought together students from across colleges to participate in debates, cultural performances, and knowledge competitions. It celebrated India's rich heritage while fostering modern thinking and innovation.",
    images: ["/images/a3-1.jpg", "/images/a3-2.png"],
  },
  {
    id: "court-charades",
    number: "10",
    title: "Court Charades",
    tag: "Mock Trial",
    description:
      "Courtroom Charades is a battle of critical thinking, debate, and analytical skills. Participants form pairs and must defend their client while their opponents argue against them. Each team is assigned a case and their position, with 30 minutes to prepare using a provided dossier of basic case details. The goal: convince the audience, jury, and judge why their client is innocent — or guilty. It's a thrilling clash of wit, strategy, and persuasion — perfect for anyone who loves a good intellectual showdown.",
    images: ["/images/c1.jpg", "/images/c2.jpeg"],
  },
  {
    id: "plot-pursuit",
    number: "11",
    title: "Plot Pursuit | Verse Voyage",
    tag: "Treasure Hunt & Storytelling",
    description:
      "This event was a perfect combination of treasure hunt and creativity. Participants were given clues that were cleverly scattered around the college premises, and with the help of these clues, they wove amazing stories.",
    images: ["/images/p1.png", "/images/p2.png"],
  },
  {
    id: "tick-tock-fall",
    number: "12",
    title: "Tick Tock Fall",
    tag: "Balloon Debate",
    description:
      "Ticktock Fall was a one-of-its-kind balloon debate in which participants imagined themselves in a hot air balloon that was sinking. The goal was to win the approval of the audience by persuading them why they should not be thrown out of the balloon, as there was not enough room for everyone to stay and someone had to be ejected to save the rest.",
    images: ["/images/t1.jpg", "/images/t2.jpg", "/images/t3.jpg"],
  },
  {
    id: "x-con",
    number: "13",
    title: "X-CON",
    tag: "International MUN",
    description:
      "International MUN brought the world stage to our college! Students from various colleges converged to engage in lively debates, representing assigned countries. They tackled complex global issues, honing their research, public speaking, and diplomacy skills in a dynamic and competitive environment. It was a thrilling experience that fostered international understanding among many students, shaping future global leaders.",
    images: ["/images/x1.jpeg", "/images/x2.jpeg", "/images/x3.jpg"],
  },
  {
    id: "aryavarta-2",
    number: "14",
    title: "Aryavarta 2.0",
    tag: "Flagship · Quiz & Debate",
    description:
      "Aryavarta 2.0 celebrated the vibrant spirit of Indian culture. This captivating interdepartmental event consisted of two exhilarating days filled with knowledge, camaraderie, and excitement, deepening one's appreciation for our glorious past. Participants engaged in thrilling quizzes and lively debates promoting India's rich heritage and legacy.",
    images: ["/images/a2-1.jpg", "/images/a2-2.png"],
  },
  {
    id: "aryavarta-1",
    number: "15",
    title: "Aryavarta 1.0",
    tag: "Flagship · Quiz & Debate",
    description:
      "This fun competition between different college departments brought everyone together to celebrate India's incredible heritage. Students put their knowledge to the test in a challenging quiz and a lively debate about important Indian topics. It was an exciting event that sparked a love for learning about India's rich history and traditions, leaving everyone feeling proud and connected to their roots.",
    images: ["/images/a1.jpg", "/images/a2.jpg", "/images/a3.png"],
  },
  {
    id: "chakravyuh",
    number: "16",
    title: "Chakravyuh",
    tag: "Interdepartmental Quiz · 8th–9th Sept",
    description:
      "Chakravyuh, DJSCE eXpress' interdepartmental quiz, challenged teams to navigate rapid-fire rounds and layered questions — a true test of knowledge, speed, and teamwork under pressure.",
    images: ["/images/chk.png"],
  },
];

export default events;
