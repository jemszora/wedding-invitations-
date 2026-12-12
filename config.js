/* ============================================================
   config.js  –  CHANGE EVERYTHING HERE (names, date, venue,
   events, photos, images, WhatsApp number, music).
   Save the file and refresh index.html. Keep the quotes "".
   ============================================================ */
const CONFIG = {
  bgImage:   "images/invitation.jpg",         // your full invitation card: shown behind the door and on the welcome screen (never cropped)
  detailsBg: "images/details_bg.jpg",       // background picture behind the countdown
  scratchBg: "images/scratch_bg.jpg",       // background picture behind the scratch card
  introVideo: "video/intro.mp4",            // opening video: plays when the guest taps
  introPoster: "images/intro_poster.jpg",   // picture shown before the tap (first frame of the video)
  music: "",                                // optional: your own song, e.g. "music/song.mp3" (empty = built-in soft music)
  groom: "Ram", bride: "Rani",
  date: "2027-03-12T10:00:00",            // wedding date & time
  dateLabel: "12 March 2027",
  venue: "Royal Palace Banquet, Your City", // venue name
  address: "Replace with full venue address",
  mapQuery: "Taj Lake Palace, Udaipur",     // Google Maps search text
  whatsapp: "919999999999",                 // country code + number, no + or spaces
  message: "",                              // optional small line under the date in the scratch card (can stay empty)
  events: [
    { icon: "🪔", name: "Ganesh Sthapana", date: "8 March 2027",  time: "9:00 AM", caption: "", media: [] },  // media: ["images/a.mp4", "images/b.jpg", "images/c.gif", "images/d.pdf"] (jetla joiye teta)
    { icon: "🌿", name: "Mehendi",         date: "9 March 2027",  time: "4:00 PM" },
    { icon: "💛", name: "Haldi",           date: "10 March 2027", time: "10:00 AM" },
    { icon: "🎶", name: "Sangeet",         date: "10 March 2027", time: "7:00 PM" },
    { icon: "🔥", name: "Wedding Ceremony",date: "12 March 2027", time: "10:00 AM" },
    { icon: "🥂", name: "Reception",       date: "12 March 2027", time: "8:00 PM" }
  ],
  // Replace with your own photo paths, e.g. "images/p1.jpg"
  photos: [null, null, null, null, null, null],
  // Gallery: ek j frame, badha photo temā vārāfarti badlāy
  heroImg: "images/couple.jpg",  // video pachi aakhi screen par aavto couple photo
  heroText: "bottom",           // "bottom" / "top" / "none" (photo par naam-tarikh)
  showEventText: false,  // false = events ma matra photo/video/GIF dekhay, true = naam/tarikh/samay pan
  galleryCaption: "Our Moments",
  fitMode: "fill",  // "fill" = frame bhari de (photoAdj thi goththavo), "fit" = photo kapay nahi
  photoAdj: [],      // darek photo mate { x: 0..1, y: 0..1, z: 1..3 } (position ane zoom)
  frameRatio: "2/3",
  frameBox: [30.3, 24, 8.2, 24],  // frame ni andar ni jagya: upar, jamna, niche, dabe (%)   // frame image ni width/height
  frameImg: "images/frame.webp",
  frameMask: "images/frame_mask.png"
};
