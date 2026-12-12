*** SAUTHI SAHELO RASTO: editor.html ***
  editor.html ne Chrome ma kholo (double-click). Form ma naam, tarikh, sthal, events, video, photos,
  music badhu bharo/badlo -> "Preview" thi juo -> "Download invitation.html" thi taiyar website lo.
  Taiyar invitation.html ek j file chhe: tene koi pan hosting (Netlify, GitHub Pages) par mukhi sakay
  ke WhatsApp par moklo. Pachhi fari badlavu hoy to editor ma "Open saved" thi te file kholo.
  (Internet chalu hovu joiye.)

WEDDING INVITATION – KEVI RITE BADLAVU (કેવી રીતે બદલવું)
=========================================================

FOLDER MA FILES
  index.html   -> website nu structure (vagar jarur badalvu nahi)
  style.css    -> rang, font, design
  config.js    -> *** BADHU AHIYA THI BADLO ***
  script.js    -> animation / logic
  images/      -> door.jpg, bg.jpg, couple.png (tamara photos)

CHALAVAVU
  index.html ne double-click karo (Chrome/Safari). Internet chalu hovu joiye.
  Online mukva: aakho folder Netlify / GitHub Pages par upload karo.

config.js MA SHU BADLAI SHAKE
  groom / bride        -> var-vadhu nu naam
  date, dateLabel      -> lagn ni tarikh (countdown mate date: "2027-03-12T10:00:00")
  venue, address       -> sthal nu naam ane address
  mapQuery             -> Google Map ma shodhava nu naam/address
  whatsapp             -> RSVP no number (91 sathe, + vagar: 919876543210)
  message              -> scratch card ma tarikh nichhe nano sandesh (khali rakhi shakay). Scratch ma lagn ni tarikh (dateLabel) khule chhe
  events               -> 6 kaaryakram: icon, name, date, time
  photos               -> gallery na photos: ["images/p1.jpg", ...]
  introVideo           -> shuru no video (video/intro.mp4) – tap karta play thay
  bgImage              -> darwaja khulya pachhi no AAKHO invitation card photo (images/invitation.jpg), cut nahi thay
  detailsBg            -> countdown pachhal no background photo (images/details_bg.jpg)
  scratchBg            -> scratch card pachhal no background photo (images/scratch_bg.jpg)
  introPoster          -> tap pehla dekhato photo (images/intro_poster.jpg) = video no pehlo frame
  music                -> tamaru gamtu gaanu: "music/song.mp3" (khali = built-in music)

PHOTO KEVI RITE BADLAVO
  1) Navo photo images/ folder ma mukho
  2) config.js ma tenu naam lakho, e.g. doorImage: "images/mara-door.jpg"
  Darwaja no photo ubho hovo joiye ane vachche thi baney darwaja symmetric.

RANG BADLAVA
  style.css na sauthi upar :root { --pink, --gold, --deep ... } ma hex rang badlo.

VIDEO BADLAVO
  Navo video video/ folder ma intro.mp4 naam thi mukho (9:16 ubho video saru). Photo mate tena pehla frame ni image intro_poster.jpg banavo.

EVENT MA STORY MEDIA (NAVU)
  editor.html ma "2. કાર્યક્રમો" ma darek event niche "Story (9:16)" row chhe -> "અપલોડ" thi
  Instagram story size (9:16 ubho) video / photo / GIF mukho. Website ma te event card ma dekhase.
  Folder version ma: config.js ma event ma  media: "images/event1.mp4"  (ke .jpg / .gif) lakho.

GALLERY (EK J FRAME)
  editor.html ma "4. Gallery – ફોટો ફ્રેમ": ek caption, ane "બદલો" thi potani frame (PNG, vachche transparent) mukvi.
  Badha photo e j frame ma vaarafari badlata rahe chhe. Frame ni andar ni jagya potey shodhaay chhe.
  Folder version ma frame badalva: images/frame.webp ane images/frame_mask.png (mask editor thi j bane chhe, etle frame editor ma badlo).

GALLERY SLIDESHOW
  Photo potey 3.8 second e badlay chhe, ane aangli thi dabay-khenchi ne (swipe) pan badli shakay. Niche dots chhe.
  Photo par tap karo to full screen. Editor ma "ફોટો પૂરો દેખાય / ફ્રેમ આખી ભરાય" thi fit select karo.

PHOTO FRAME MA FIT KARVA
  Default ma photo frame ni andar ni poori jagya bhari de chhe. Editor ma darek photo ni baju "✂" dabavo:
  photo ne aangli thi khencho (konsu bhag dekhay) ane niche ni slider thi zoom karo. "✔ થઈ ગયું" dabavo.
  "ફોટો પૂરો દેખાય" select karo to photo kapay nahi (upar-niche jhapsi jagya rahe).

EVENTS MA MATRA PHOTO/VIDEO/GIF
  Default ma events ma naam/tarikh/samay dekhata nathi, matra tame upload kareli file (ane caption) dekhay chhe.
  Je event ma kai upload nathi te site par dekhatu nathi (badhu khali hoy to aakho section chhupai jay).
  Editor ma "2. કાર્યક્રમો": "➕ કાર્યક્રમ ઉમેરો" / "🗑 કાઢો" thi event vadhaarvo-ghatadvo.

PEHLU PAGE (VIDEO PACHI): COUPLE PHOTO AAKHI SCREEN
  Video pachi couple photo aakhi screen par dekhay chhe (dhime dhime zoom), upar/niche naam, tarikh ane "Open Invitation" button.
  Editor ma "3. વિડિયો, ફોટા અને સંગીત": "કપલ ફોટો" badlo, ane select thi naam/tarikh nicche / upar / batavvu nahi pasand karo.
  Jo photo ma pehla thi j text hoy (jem ke Wedding 30th November...) to "બતાવવું નહીં" select karo.
