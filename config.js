/* =====================================================================
   JORDAN CONNOR'S CHRISTENING — ONE FILE TO EDIT EVERYTHING
   ---------------------------------------------------------------------
   • Change any text between the quotes "like this". Keep the quotes.
   • Every line in a list ends with a comma.
   • Save the file and refresh the page to see the change.
   • Section titles have two parts: a handwritten "script" word on top and
     a big "main" title under it.
   • Photos go in the  photos/  folder; then add the file name to
     "gallery" below.  Other pictures live in  images/ .
   ===================================================================== */
window.INVITE = {

  /* ---------- Page title and link preview (Facebook / Messenger) ---------- */
  meta: {
    pageTitle: "Jordan Connor’s Christening • December 19, 2026",
    description: "You’re invited to the Christening of Jordan Connor P. Magalong on Saturday, December 19, 2026 at 10:00 AM.",
    // Link previews are set in index.html <head> (Facebook can't read
    // JavaScript). The preview picture is images/og-preview.jpg (1200×630).
  },

  /* ---------- Colours (any CSS colour) ---------- */
  colors: {
    paper:     "#fbf7ee", // page background (matches the watercolour paper)
    card:      "#fffdf8", // cards
    blue:      "#4f7fae", // headings, buttons
    blueSoft:  "#dbe8f4", // soft blue fills
    blueLine:  "#bcd3ea", // borders
    brown:     "#8a6348", // body text
    gold:      "#c9b18f", // dividers, hearts, stars
  },

  /* ---------- Music (plays only after the envelope is tapped) ---------- */
  music: {
    file: "music/carefree-kevin-macleod.mp3",
    volume: 0.55, // 0 to 1
    credit: "Music: “Carefree” by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 3.0 (CC BY 3.0), via Wikimedia Commons.",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Carefree_(ISRC_USUAN1400037).mp3",
  },

  /* ---------- Envelope intro ---------- */
  envelope: {
    to: "You’re invited",
    monogram: "J",        // letter on the wax seal
    hint: "Tap to open",
  },

  /* ---------- Cover ---------- */
  child: {
    firstNames: "Jordan Connor",           // shown with spaced-out letters
    fullName: "Jordan Connor P. Magalong",
    shortName: "Jordan",
    nickname: "Concon",                    // used warmly around the page
    nicknameLine: "Baby Concon",           // shown on the cover under the full name
    coverPhoto: "images/cover-photo.jpg",
  },
  cover: {
    invitedLine: "You’re invited to the",
    eventLine: "Christening of",
  },

  /* ---------- Date & countdown ----------
     The countdown runs to this exact moment. "+08:00" = Philippine time. */
  event: {
    dateTimeISO: "2026-12-19T10:00:00+08:00",
    dayLabel: "Saturday",
    dateLabel: "December 19, 2026",
    timeLabel: "10:00 AM",
  },
  countdown: {
    title: { script: "The", main: "Countdown" },
    line: "The countdown to Baby Concon’s Baptism has begun… We can’t wait!",
    todayLine: "Today is Concon’s big day!",
    note: "December 19, 2026 · 10:00 AM (Philippine time)",
  },

  /* ---------- Bible verse ---------- */
  verse: {
    text: "The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you; the Lord turn his face toward you and give you peace.",
    ref: "Numbers 6:24–26 (NIV)",
  },

  /* ---------- Schedule / timeline ----------
     One line per moment of the day, in order. "who" is optional and shows
     as a small tag (e.g. who should arrive). "place": "church" or "reception". */
  schedule: {
    title: { script: "Order of the Day", main: "Schedule" },
    line: "Here’s how Concon’s special day will go. Kindly take note of your arrival time.",
    churchLabel: "At the Church",
    receptionLabel: "At the Reception",
    items: [
      { time: "9:30 AM",  place: "church",    who: "Godparents", title: "Godparents arrive",
        detail: "Please arrive 30 minutes before the ceremony." },
      { time: "10:00 AM", place: "church",    title: "Baptism ceremony begins",
        detail: "Saint John Paul II Mission Station" },
      { time: "11:30 AM", place: "reception", who: "Guests", title: "Guests arrive at the reception",
        detail: "Please arrive 30 minutes before the program." },
      { time: "12:00 NN", place: "reception", title: "Program starts",
        detail: "One Cafe and Events Place" },
      { time: "4:00 PM",  place: "reception", title: "Program ends",
        detail: "Thank you for celebrating with us!" },
    ],
  },

  /* ---------- Ceremony & reception ---------- */
  locations: {
    title: { script: "The", main: "Location" },
    ceremony: {
      heading: "Ceremony",
      time: "Baptism starts at 10:00 AM",
      note: "Godparents, please arrive by 9:30 AM — 30 minutes before the ceremony.",
      name: "Saint John Paul II Mission Station",
      address: "Jaime Cardinal Sin St. corner Shaw Blvd., Mandaluyong City",
      mapUrl: "https://maps.app.goo.gl/JWCT3Fr8aLALmtU56",
    },
    reception: {
      heading: "Reception",
      time: "Program: 12:00 NN – 4:00 PM",
      note: "Guests, please arrive by 11:30 AM — 30 minutes before the program.",
      name: "One Cafe and Events Place",
      address: "6th Floor, One Corporate Centre, Doña Julia Vargas Ave. corner Meralco Ave., Ortigas Center, Pasig City",
      mapUrl: "https://maps.app.goo.gl/dqfdzMFgZsiQnSYu8",
    },
    mapButton: "View map",
  },

  /* ---------- Dress code ---------- */
  dressCode: {
    title: { script: "Our", main: "Dress Code" },
    line: "We would be delighted if you could join us in your best semi-formal attire following our color palette.",
    groups: [
      { who: "For Godparents", rule: "Strictly semi-formal", colorName: "White",
        swatches: ["#ffffff", "#f7f3ea"] },
      { who: "For Guests", rule: "Strictly semi-formal", colorName: "Baby Blue & Shades of Brown",
        swatches: ["#cfe1f3", "#a9c8e8", "#6f4e37", "#946b4a", "#b98d63", "#dcc09c"] },
    ],
  },

  /* ---------- Gift guide ----------
     image: shows a photo (put it in images/); or use icon: "clothes" / "toys" for a drawn icon instead. */
  gifts: {
    title: { script: "A Little", main: "Gift Guide" },
    line: "Your presence is the greatest gift to us!",
    subline: "Should you wish to bring something for Baby Concon, here are a few ideas.",
    items: [
      { name: "Terno Clothes / Onesie", detail: "Matching terno sets or onesies, 12–18 months", image: "images/gift-clothes.jpg" },
      { name: "Learning Toys", detail: "Stacking rings, shape sorters, soft blocks", image: "images/gift-learning-toys.jpg" },
      { name: "Milk",    detail: "NAN INFINIPRO HA, 6–12 months", image: "images/nan-infinipro-ha.jpg" },
      { name: "Diapers", detail: "Rascals, size L–XL",            image: "images/rascals-l-xl.jpg" },
    ],
    monetaryTitle: "Monetary Gift",
    monetaryLine: "For those who prefer to give a monetary gift for Concon’s future needs, you may scan the BDO QR code below (InstaPay accepted). Thank you for your love and generosity!",
    qrImage: "images/qr-bdo.jpg",   // leave "" to show the placeholder
    qrPlaceholder: "QR code coming soon",
  },

  /* ---------- Health protocol ---------- */
  protocol: {
    title: { script: "Health", main: "Protocol" },
    line: "To keep our little one and all our guests safe and well, we kindly ask everyone to observe these simple protocols.",
    items: [
      { icon: "sanitize", text: "Please sanitize your hands" },
      { icon: "nosmoke",  text: "No smoking or vaping" },
      { icon: "nokiss",   text: "Please no kissing the baby" },
      { icon: "mask",     text: "Wear a face mask if you have cold or flu-like symptoms" },
    ],
  },

  /* ---------- Godparents ---------- */
  godparents: {
    title: { script: "Our Beloved", main: "Godparents" },
    line: "With grateful hearts, we present our beloved Godparents, who will guide and support our child in faith and life.",
    ninongsTitle: "Godfathers", ninongsSub: "Ninongs",
    ninangsTitle: "Godmothers", ninangsSub: "Ninangs",
    ninongs: [
      "Gab Remolona", "Reynan Obenario", "Jhay Quibuyen", "Aris Victor Luarca", "Leuther Jamin Yap",
      "Marco Pauly", "Jerry Lim", "Ralph Miguel Dorio", "RJ Concepcion",
      "Rane Ledesma", "Paul Vanta", "Romeo Cardines", "Fritz Tenio", "RVE",
      "Kurt Melendres", "RJ Magalong", "Rhon Garcia", "Jim Magalong",
      "Edison Villar", "Royethson Baliuag", "Ralph Pacheco", "Sherwin Lorenzana",
      "John Aaron Patag", "Melvin Santiago", "Dave Cabuatan", "Rap Perico",
      "Steven Ferrer", "Tim Vidallo", "Von Pasion",
    ],
    ninangs: [
      "Joanna Mae Magalong", "Gladys Apaya", "Venus Laborera", "Michole Aban",
      "Shin Español", "Donna Fer Nucum", "Lovely Peralta", "Synderella Sagun",
      "Sophia Magalong", "Chloe Anne Obenario", "Marianne Patricia Saludsong",
      "Blessy Anne Diego", "Marianne Joy Singco", "Elly Jane Cabalza",
      "Nikki Adelente", "Tessa Divino", "Tricia Janelle Francisco",
      "Michaela Pusing", "Mica Pusing",
    ],
  },

  /* ---------- Photo gallery ----------
     Each line is one slide, in order.
     • A real photo:   { file: "studio-01.jpg", caption: "Our little angel" },
       (copy the photo into the  photos/  folder first; keep it around
        1200–1600 px wide and under ~300 KB)
     • An empty frame: { placeholder: true },
     To add a studio photo, just replace one  { placeholder: true }  line
     with a photo line. Empty frames can't be tapped open. */
  gallery: {
    title: { script: "Our Little", main: "Blessing" },
    line: "A few sweet moments of our little Concon. Tap a photo to see it bigger.",
    folder: "photos/",
    placeholderText: "Photo coming soon",
    photos: [
      { file: "jordan-1.jpg", caption: "Jordan Connor" },
      { file: "studio-01.jpg", caption: "Our little angel" },
      { file: "studio-02.jpg", caption: "Pure joy" },
      { file: "studio-03.jpg", caption: "Blessed and loved" },
      { file: "studio-04.jpg", caption: "Concon and his teddy" },
      { file: "studio-05.jpg", caption: "Child of God" },
    ],
  },

  /* ---------- RSVP ----------
     1. Set up the Google Sheet + Apps Script (see README.md and Code.gs).
     2. Paste the Web app URL (ends in /exec) into rsvpUrl below.
     Until rsvpUrl is filled in, the form shows "RSVP opening soon". */
  rsvp: {
    title: { script: "Kindly", main: "RSVP" },
    rsvpUrl: "https://script.google.com/macros/s/AKfycbwCBhHutWWOFt8isWsKRe5Jf5Ue4lmkQO1C6OqPWBbBphqzYOzsAQmruIfPlYgBxu5_/exec",
    deadline: "",       // e.g. "December 10, 2026" → "Kindly RSVP on or before December 10, 2026"
    line: "Please let us know if you can celebrate with us.",
    openingSoon: "RSVP opening soon — please check back in a little while.",
    roles: ["Ninong", "Ninang", "Guest"],
    maxGuests: 10,
    thankYouTitle: "Thank you!",
    thankYouLine: "Your RSVP has been received. Concon can’t wait to see you!",
    errorLine: "Sorry, something went wrong. Please try again, or message us directly.",
  },

  /* ---------- Closing ---------- */
  closing: {
    footerLine: "Made with love by Princess & JM for Baby Concon",
    title: { script: "With", main: "Love" },
    message: "As we celebrate the beginning of our little Concon’s journey of faith, we would be deeply honored to have you with us on this very special day. Your presence, love, and prayers will make this precious occasion even more meaningful to our family.",
    signoff: "With love and gratitude,",
    parents: "Princess & JM",
    parentsLabel: "Concon’s Mama & Papa",
  },
};
