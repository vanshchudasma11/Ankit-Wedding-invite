export interface Ceremony {
  id: string;
  name: string;
  badge?: string;
  date: string;
  displayDate: string;
  time: string;
  venueName: string;
  venueAddress: string;
  quote: string;
  dressCode?: string;
  image: string;
  mapUrl?: string;
}

export interface WeddingConfig {
  groomName: string;
  brideName: string;
  togetherTitle: string;
  invitationText: string;
  shloka: {
    symbol: string;
    text: string[];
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
  invitationText: "We request the honour of your gracious presence to celebrate our wedding",
  shloka: {
    symbol: "ॐ",
    text: [
      "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।",
      "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥"
    ]
  },
  weddingDateIso: "2027-01-26T10:30:00+05:30",
  weddingDateDisplay: {
    day: "26",
    month: "JANUARY",
    year: "2027",
    weekday: "TUESDAY"
  },
  mainVenue: {
    name: "\"KABIR FARM\"",
    road: "Near Somnath Mahadev Mandir, Narol Bridge, Vishala,",
    city: "Ahmedabad, Gujarat 382405",
    fullAddress: `\"KABIR FARM\", ${KABIR_FARM_ADDRESS}`,
    mapEmbedUrl: "https://maps.google.com/maps?q=22.9815614,72.5495848+(Kabir+Farm)&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: KABIR_FARM_MAP_LINK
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
      badge: "🌺 Shri Ganesh Pujan / Tel 🌺",
      date: "20 Jan 2027",
      displayDate: "20 JANUARY 2027",
      time: "Wednesday",
      venueName: "At Our Residence",
      venueAddress: "",
      quote: "Beginning our sacred celebrations with the divine blessings of Lord Ganesha...❣",
      image: "/assets/ceremonies/ganesh_sthapna.jfif"
    },
    {
      id: "mandap",
      name: "Mandap",
      badge: "💖 Mandap 💖",
      date: "22 Jan 2027",
      displayDate: "22 JANUARY 2027",
      time: "Friday",
      venueName: "At Our Residence",
      venueAddress: "",
      quote: "A little tradition, a lot of love...❣",
      image: "/assets/ceremonies/mandap_ropan.png"
    },
    {
      id: "haldi",
      name: "The Golden Beginning - Haldi",
      badge: "The Golden Beginning - Haldi 💛",
      date: "25 Jan 2027",
      displayDate: "25 JANUARY 2027",
      time: "12:30 PM",
      venueName: "\"KABIR FARM\"",
      venueAddress: "Somnath Mandir Road, Near Vishala Bridge, Vasna, Ahmedabad.",
      quote: "Haldi Vibes & Happy Hearts....❣",
      dressCode: "Shades of Pink & Purple",
      image: "/assets/ceremonies/haldi.png",
      mapUrl: KABIR_FARM_MAP_LINK
    },
    {
      id: "sangeet-sandhya",
      name: "Sangeet Sandhya",
      badge: "🎶 Sangeet Sandhya 🎶",
      date: "25 Jan 2027",
      displayDate: "25 JANUARY 2027",
      time: "6:00 PM onwards",
      venueName: "\"KABIR FARM\"",
      venueAddress: KABIR_FARM_ADDRESS,
      quote: "An evening of beats, music & dance...❣",
      image: "/assets/ceremonies/dance_night.png",
      mapUrl: KABIR_FARM_MAP_LINK
    },
    {
      id: "baraat",
      name: "Baraat",
      badge: "🚗 Baraat 🚗",
      date: "26 Jan 2027",
      displayDate: "26 JANUARY 2027",
      time: "9:00 AM",
      venueName: "\"KABIR FARM\"",
      venueAddress: "Departure from Somnath Mandir to Kabir Farm",
      quote: "The Grand Arrival of Groom...❣",
      image: "/assets/ceremonies/baraat.jpg",
      mapUrl: KABIR_FARM_MAP_LINK
    },
    {
      id: "tika-ceremony-dinner",
      name: "Tika Ceremony and Dinner / Reception",
      badge: "🍽 Tika Ceremony & Dinner Reception 🍽",
      date: "26 Jan 2027",
      displayDate: "26 JANUARY 2027",
      time: "Tuesday",
      venueName: "\"KABIR FARM\"",
      venueAddress: KABIR_FARM_ADDRESS,
      quote: "Love, Laughter & Food...❣",
      image: "/assets/ceremonies/swaruchi_bhojan.jpeg",
      mapUrl: KABIR_FARM_MAP_LINK
    },
    {
      id: "vadhu-aagaman",
      name: "Bride's Arrival (Vadhu Aagaman)",
      badge: "🌸 Vadhu Aagaman 🌸",
      date: "27 Jan 2027",
      displayDate: "27 JANUARY 2027",
      time: "Wednesday",
      venueName: "At Our Residence",
      venueAddress: "",
      quote: "Welcoming the bride with love and blessings...❣",
      image: "/assets/ceremonies/vadhu_aagaman.jpg"
    }
  ]
};
