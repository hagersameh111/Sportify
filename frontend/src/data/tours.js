// Mock tour data. Replace getTours/getTour with API calls later; pages only use these two functions.
// Empty image strings show a neutral placeholder — drop real image URLs in when you have them.
const days = (n, city) => [
  ["Arrive & Settle In", "Private transfer, hotel check-in and welcome briefing."],
  ["Discover The Route", `Explore ${city} and join our guided course preview.`],
  ...Array.from({ length: Math.max(0, n - 4) }, () => ["Explore & Recover", `Free time in ${city}, optional local running guides and sightseeing.`]),
  ["Your Finish Line", "Breakfast, start transfer, race support and celebration."],
  ["Recover & Depart", "Relaxed breakfast and scheduled airport transfer."],
].slice(0, n).map(([title, text], i) => ({ day: i + 1, title, text }));

const included = ["Reserved race-friendly accommodation", "Daily breakfast and race-morning meal", "Airport and race-day transfers", "Finish-line experience",
  "Local host and 24/7 trip support", "Welcome gathering and post-race celebration"];

const mk = (t) => ({
  eyebrow: "Marathon experience",
  image: "",
  package: ["Flight Tickets", "Hotel", "Morning Meal", "Transportation"],
  included,
  itinerary: days(t.nights + 1, t.city),
  ...t,
  hotel: {
    stars: 4,
    images: [],
    address: `${t.city} city centre · 12 minutes from the race shuttle`,
    description: `A modern four-star base in ${t.city} selected for its quiet rooms, generous runner's breakfast and easy access to the race start and finish areas.`,
    amenities: ["Central Location", "Modern Rooms", "Early Race Breakfast", "City Access", "Free Wi-Fi", "Sauna & Gym", "Fitness Studio", "24h Reception"],
    room: "Superior twin or double room",
    ...t.hotel,
  },
  description: t.description ?? `${t.summary} We take care of the essential race-week logistics so you can focus on your training, your travel companions and the road ahead.`,
  duration: `${t.nights + 1} days · ${t.nights} nights`,
});

export const tours = [
  mk({ slug: "berlin-majors-weekend", title: "Berlin Majors Weekend", city: "Berlin", country: "Germany", flag: "🇩🇪", dates: "26-29 September 2026", badge: "26-29 September", nights: 3,
    disciplines: "Marathon · 42.2 KM", hotelName: "Hotel Berlin Central", price: 1490, currency: "€",
    summary: "Race one of the world's fastest courses and discover Berlin's landmark-lined marathon route.",
    description: "Race one of the world's fastest courses and discover Berlin's landmark-lined marathon route. We take care of the essential race-week logistics so you can focus on your training, your travel companions and the road ahead.",
    included: ["Reserved race-friendly accommodation", "Daily breakfast and race-morning meal", "Airport and race-day transfers", "Brandenburg Gate finish experience", "Local host and 24/7 trip support", "Welcome gathering and post-race celebration"],
    hotel: { address: "Alexanderplatz, Mitte · 12 minutes from the race shuttle", room: "Superior twin or double room" } }),
  mk({ slug: "athens-the-original", title: "Athens: The Original", city: "Athens", country: "Greece", flag: "🇬🇷", dates: "5-10 November 2026", badge: "5-10 November", nights: 5,
    disciplines: "Marathon · 10K · 5K", hotelName: "Athens Avenue Hotel", price: 1680, currency: "€", summary: "Follow the legendary route from Marathon to the marble finish inside Panathenaic Stadium." }),
  mk({ slug: "tokyo-city-marathon", title: "Tokyo City Marathon", city: "Tokyo", country: "Japan", flag: "🇯🇵", dates: "4-9 March 2027", badge: "4-9 March", nights: 5,
    disciplines: "Marathon · 42.2 KM", hotelName: "Shinjuku Granbell Hotel", price: 2350, currency: "€", summary: "Run through Tokyo's electric neighborhoods, then explore the city with local running guides." }),
  mk({ slug: "boston-legacy-tour", title: "Boston Legacy Tour", city: "Boston", country: "United States", flag: "🇺🇸", dates: "15-20 April 2027", badge: "15-20 April", nights: 5,
    disciplines: "Marathon · 5K", hotelName: "The Colonnade Boston", price: 2190, currency: "$", summary: "Experience the heritage of the world's oldest annual marathon from Hopkinton to Boylston Street." }),
  mk({ slug: "new-york-five-boroughs", title: "New York Five Boroughs", city: "New York", country: "United States", flag: "🇺🇸", dates: "3-8 November 2027", badge: "3-8 November", nights: 5,
    disciplines: "Marathon · 5K", hotelName: "Arlo Midtown", price: 2590, currency: "$", summary: "Cross five boroughs, five bridges and the unforgettable Central Park finish line." }),
  mk({ slug: "cape-town-trails", title: "Cape Town Trails", city: "Cape Town", country: "South Africa", flag: "🇿🇦", dates: "21-26 May 2027", badge: "21-26 May", nights: 5,
    disciplines: "56K Ultra · 21K Trail", hotelName: "President Hotel Cape Town", price: 1890, currency: "€", summary: "Pair an iconic mountain race with coastal recovery runs and Cape Town's natural history." }),
];

export const getTours = () => tours;
export const getTour = (slug) => tours.find((t) => t.slug === slug) ?? null;
export const relatedTour = (slug) => { const i = tours.findIndex((t) => t.slug === slug); return tours[(i + 1) % tours.length]; };
export const money = (t) => `${t.currency}${t.price.toLocaleString("en-US")}`;

export const countries = ["Algeria", "Australia", "Austria", "Bahrain", "Belgium", "Brazil", "Canada", "China", "Denmark", "Egypt", "Finland", "France", "Germany", "Greece", "India", "Ireland", "Italy", "Japan",
  "Jordan", "Kuwait", "Lebanon", "Morocco", "Netherlands", "Norway", "Oman", "Pakistan", "Qatar", "Saudi Arabia", "South Africa", "Spain", "Sweden", "Switzerland", "Turkey",
  "United Arab Emirates", "United Kingdom", "United States"];
