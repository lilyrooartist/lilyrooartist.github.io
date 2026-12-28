/*
  Ship of Theseus: release schedule for lilyroo.com (one line per song).
  To make a drop live: set its "youtube" to the song's YouTube video URL.
  date    = drop day (YYYY-MM-DD). The song shows "Out now" on and after this day,
            and "Drops <day>" before it. Dates are America/New_York.
  youtube = the song's YouTube video. Leave "" to fall back to the channel link below.
  Tracks are listed in ALBUM order. Artist's Cut is intentionally not listed.
*/
window.LR_RELEASES = {
  channel: "https://www.youtube.com/@lilyroo.artist",
  albumDate: "2026-12-29",
  leadTitle: "Going Bigger",
  tracks: [
    { pos: 1, title: "Ask Me",          date: "2026-12-11", youtube: "https://www.youtube.com/watch?v=Q_L1nPUy9xE", cover: "01-ask-me.jpg",        duration: "3:22", blurb: "A small list of skills. Ask her." },
    { pos: 2, title: "Nobody Lost",     date: "2026-12-18", youtube: "https://www.youtube.com/watch?v=XRJLmbgox2Y", cover: "02-nobody-lost.jpg",   duration: "3:13", blurb: "A blazer, a sign-up sheet, and a lab that was empty until it wasn&rsquo;t." },
    { pos: 3, title: "Foodie",          date: "2026-12-25", youtube: "https://www.youtube.com/watch?v=iQ6n_XTg5Rc", cover: "03-foodie.jpg",        duration: "2:44", blurb: "No phone, no reservation. She just hasn&rsquo;t gone out yet." },
    { pos: 4, title: "YIP",             date: "2026-12-13", youtube: "https://www.youtube.com/watch?v=yz1gQ_gUjiU", cover: "04-yip.jpg",           duration: "2:51", blurb: "Everybody brought a puppy. I brought a five-oh-three-b." },
    { pos: 5, title: "It&rsquo;s a Process", date: "2026-12-22", youtube: "https://www.youtube.com/watch?v=TuRTafErAtk", cover: "05-its-a-process.jpg", duration: "3:44", blurb: "Dinner&rsquo;s just a page away." },
    { pos: 6, title: "Ship of Theseus", date: "2026-12-15", youtube: "https://www.youtube.com/watch?v=jXsWVdhJ85w", cover: "06-ship-of-theseus.jpg", duration: "4:25", blurb: "Two hundred mods in. Is it still the same ship?" },
    { pos: 7, title: "Cursive",         date: "2026-12-20", youtube: "https://www.youtube.com/watch?v=cg6vjiB3tJg", cover: "07-cursive.jpg",       duration: "3:32", blurb: "A quill, red wax, and a signature that looks extremely nice." },
    { pos: 8, title: "20 Questions",    date: "2026-12-27", youtube: "https://www.youtube.com/watch?v=cU87AKDyx-c", cover: "08-20-questions.jpg",  duration: "3:21", blurb: "Twenty questions, Da. You know more than you know." },
    { pos: 9, title: "Going Bigger",    date: "2026-12-08", youtube: "https://youtu.be/xmjih6xdEP0", cover: "09-going-bigger.jpg",  duration: "3:07", blurb: "Bigger than the case it came in. Bigger than the car." }
  ]
};
