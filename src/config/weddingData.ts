export interface Ceremony {
  id: string;
  name: string;
  hindiName?: string;
  badge?: string;
  shubhMiti?: string;
  date: string;
  displayDate: string;
  weekday: string;
  time: string;
  venueName: string;
  venueAddress: string;
  quote: string;
  image: string;
  mapUrl?: string;
}

export interface BaraatInfo {
  title: string;
  hindiTitle: string;
  route: string;
  time: string;
  date: string;
  needsConfirmation: boolean;
  confirmationNote: string;
  quote: string;
}

export interface WeddingConfig {
  groomName: string;
  brideName: string;
  togetherTitle: string;
  invitationText: string;
  shloka: {
    symbol: string;
    hindiLines: string[];
    englishLines: string[];
  };
  weddingDateIso: string;
  weddingDateDisplay: {
    day: string;
    month: string;
    year: string;
    weekday: string;
  };
  mainVenue: {
    name: string;
    road: string;
    city: string;
    fullAddress: string;
    mapEmbedUrl: string;
    mapDirectionsUrl: string;
  };
  baraat: BaraatInfo;
  ceremonies: Ceremony[];
  couplePhoto: string;
  monogramImage: string;
  heroPoster: string;
  heroVideo: string;
  audioTrack: string;
}

const KABIR_FARM_MAP_LINK = "https://maps.app.goo.gl/W9tr22hJU6C42DHY6";
const KABIR_FARM_ADDRESS = "Near Somnath Mahadev Mandir, Narol Bridge, Vishala, Ahmedabad, Gujarat 382405";

export const weddingData: WeddingConfig = {
  groomName: "Ankit",
  brideName: "Vanshita",
  togetherTitle: "TOGETHER WITH THEIR FAMILIES",
  invitationText: "We request the honour of your gracious presence to celebrate our royal wedding",
  shloka: {
    symbol: "॥ श्री गणेशाय नमः ॥",
    hindiLines: [
      "ऋद्धि सिद्धि के दाता सुनो गणपति, गौरी के लाल।",
      "प्रथम निमंत्रण आपको, ब्रह्मा विष्णु महेश॥"
    ],
    englishLines: [
      "Salutations to Lord Ganesha",
      "Giver of Riddhi and Siddhi, come O son of Gauri, Ganesha.",
      "First invitation to you, Brahma, Vishnu, Mahesh."
    ]
  },
  weddingDateIso: "2027-01-26T18:00:00+05:30",
  weddingDateDisplay: {
    day: "26",
    month: "JANUARY",
    year: "2027",
    weekday: "TUESDAY"
  },
  mainVenue: {
    name: "KABIR FARM",
    road: "Near Somnath Mahadev Mandir, Narol Bridge, Vishala,",
    city: "Ahmedabad, Gujarat 382405",
    fullAddress: `KABIR FARM, ${KABIR_FARM_ADDRESS}`,
    mapEmbedUrl: "https://maps.google.com/maps?q=22.9815614,72.5495848+(Kabir+Farm)&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: KABIR_FARM_MAP_LINK
  },
  baraat: {
    title: "Baraat Procession",
    hindiTitle: "शुभ बारात प्रस्थान",
    route: "The Baraat will depart from Somnath Mandir to Kabir Farm",
    time: "9:00 AM",
    date: "26 January 2026",
    needsConfirmation: true,
    confirmationNote: "Note: Date printed as 26 January 2026 in Kankotri (Awaiting confirmation: Likely 26 January 2027 to align with wedding festivities)",
    quote: "The grand royal procession of celebration, band, baaja & joyous arrival... 🎺✨"
  },
  couplePhoto: "/assets/ceremonies/couple.jpeg",
  monogramImage: "/assets/media/monogram.webp",
  heroPoster: "/assets/media/hero-poster.webp",
  heroVideo: "/assets/media/hero.mp4",
  audioTrack: "/assets/media/music.mp3",
  ceremonies: [
    {
      id: "shri-ganesh-pujan-tel",
      name: "Shri Ganesh Pujan / Tel",
      hindiName: "श्री गणेश पूजन / तेल",
      badge: "🌺 Shri Ganesh Pujan / Tel 🌺",
      shubhMiti: "Shubhmiti Paush Shukla 13",
      date: "20 Jan 2027",
      displayDate: "20 JANUARY 2027",
      weekday: "Wednesday",
      time: "Auspicious Hours",
      venueName: "At Our Residence",
      venueAddress: "Ahmedabad",
      quote: "Beginning our sacred journey with the divine blessings of Lord Ganesha... ❣",
      image: "/assets/ceremonies/ganesh_sthapna.jfif"
    },
    {
      id: "mandap",
      name: "Mandap",
      hindiName: "मंडप रोपण",
      badge: "💖 Mandap 💖",
      shubhMiti: "Shubhmiti Paush Shukla 15",
      date: "22 Jan 2027",
      displayDate: "22 JANUARY 2027",
      weekday: "Friday",
      time: "Auspicious Hours",
      venueName: "KABIR FARM",
      venueAddress: KABIR_FARM_ADDRESS,
      quote: "The sanctified pillar of holy vows, traditions and ancestral grace... ❣",
      image: "/assets/ceremonies/mandap_ropan.png",
      mapUrl: KABIR_FARM_MAP_LINK
    },
    {
      id: "sangeet-sandhya",
      name: "Sangeet Sandhya",
      hindiName: "संगीत संध्या",
      badge: "🎶 Sangeet Sandhya 🎶",
      shubhMiti: "Shubhmiti Magh Krishna 3",
      date: "25 Jan 2027",
      displayDate: "25 JANUARY 2027",
      weekday: "Monday",
      time: "6:00 PM onwards",
      venueName: "KABIR FARM",
      venueAddress: KABIR_FARM_ADDRESS,
      quote: "An enchanting evening of beats, rhythmic joy, music & dance... 🎶❣",
      image: "/assets/ceremonies/dance_night.png",
      mapUrl: KABIR_FARM_MAP_LINK
    },
    {
      id: "tika-ceremony-dinner",
      name: "Tika Ceremony and Dinner / Reception",
      hindiName: "टीका एवं प्रीतिभोज / स्वरुचि भोजन",
      badge: "🍽 Tika Ceremony & Dinner Reception 🍽",
      shubhMiti: "Shubhmiti Magh Krishna 4",
      date: "26 Jan 2027",
      displayDate: "26 JANUARY 2027",
      weekday: "Tuesday",
      time: "Evening & Dinner",
      venueName: "KABIR FARM",
      venueAddress: KABIR_FARM_ADDRESS,
      quote: "Sacred blessings, celebration feast and the joy of eternal togetherness... 🍽❣",
      image: "/assets/ceremonies/swaruchi_bhojan.jpeg",
      mapUrl: KABIR_FARM_MAP_LINK
    },
    {
      id: "vadhu-aagaman",
      name: "Bride's Arrival (Vadhu Aagaman)",
      hindiName: "वधू आगमन",
      badge: "🌸 Vadhu Aagaman 🌸",
      shubhMiti: "Shubhmiti Magh Krishna 5",
      date: "27 Jan 2027",
      displayDate: "27 JANUARY 2027",
      weekday: "Wednesday",
      time: "Auspicious Hours",
      venueName: "At Our Residence",
      venueAddress: "Ahmedabad",
      quote: "Welcoming the auspicious bride with heartfelt warmth, joy & blessings... 💖❣",
      image: "/assets/ceremonies/jan_aagman.png",
      mapUrl: KABIR_FARM_MAP_LINK
    }
  ]
};

