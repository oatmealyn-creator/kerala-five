export type SpotCategory = "highlands" | "backwaters" | "heritage";

export interface TouristSpot {
  id: string;
  index: string;
  name: string;
  region: string;
  category: SpotCategory;
  categoryLabel: string;
  coordinates: string;
  elevation: string;
  bestWindow: string;
  stayDuration: string;
  tagline: string;
  summary: string;
  highlights: string[];
  reachAndTiming: string[];
  insiderNote: string;
}

export const keralaSpots: TouristSpot[] = [
  {
    id: "munnar",
    index: "01",
    name: "Munnar",
    region: "Idukki · Western Ghats",
    category: "highlands",
    categoryLabel: "Highlands",
    coordinates: "10.0889° N, 77.0595° E",
    elevation: "1,600 m",
    bestWindow: "Sep – Mar",
    stayDuration: "2 Nights",
    tagline: "High-altitude tea terraces wrapped in morning cloud.",
    summary:
      "Once the summer retreat of the colonial planters, Munnar sits where three mountain streams meet across the Kannan Devan hills. Expect cool air, sweeping emerald slopes, and rare Nilgiri wildlife.",
    highlights: [
      "Walk Eravikulam National Park early for Nilgiri tahr sightings along the Shola grasslands.",
      "Cycle or drive past Kolukkumalai and Lockheart Gap at sunrise before tour buses arrive.",
      "Tour the Tata Tea Museum for heritage processing machinery and single-estate tastings."
    ],
    reachAndTiming: [
      "Nearest airport: Cochin International (COK), ~3.5 to 4 hours uphill via NH85.",
      "Best light hits between 6:15 AM and 8:30 AM; afternoon mist settles around 3:00 PM.",
      "Book Eravikulam entry slots online at least 48 hours ahead during December weekends."
    ],
    insiderNote:
      "Skip the crowded town center—stay 20 minutes out toward Chinnakanal or Suryanelli for silent valley views."
  },
  {
    id: "alleppey",
    index: "02",
    name: "Alleppey (Alappuzha)",
    region: "Vembanad · Central Backwaters",
    category: "backwaters",
    categoryLabel: "Backwaters",
    coordinates: "9.4981° N, 76.3388° E",
    elevation: "Sea level",
    bestWindow: "Nov – Feb",
    stayDuration: "1–2 Nights",
    tagline: "Slow wooden kettuvallams gliding past paddy fields below sea level.",
    summary:
      "Alleppey is the living artery of Kerala's backwater lattice—a calm grid of palm-lined canals, toddy shops, and Kuttanad's famed below-sea-level rice paddies.",
    highlights: [
      "Take a sunrise shikara or kayak into narrow village canals where large houseboats cannot enter.",
      "Drift across Vembanad Lake at golden hour with freshly grilled karimeen (pearl spot fish).",
      "Visit Marari Beach 25 minutes north for quiet stretches of sand away from the boat jetties."
    ],
    reachAndTiming: [
      "1.5 hours south of Kochi by road or direct coastal rail to Alappuzha station.",
      "Houseboats dock overnight between 5:30 PM and 7:30 AM to keep canal waters undisturbed.",
      "November through February brings crisp evenings (22–28°C) and low humidity."
    ],
    insiderNote:
      "A 3-hour morning shikara + heritage homestay often beats a noisy 24-hour boat if you want silence."
  },
  {
    id: "fort-kochi",
    index: "03",
    name: "Fort Kochi",
    region: "Ernakulam · Malabar Coast",
    category: "heritage",
    categoryLabel: "Heritage",
    coordinates: "9.9658° N, 76.2421° E",
    elevation: "Coastal",
    bestWindow: "Oct – Mar",
    stayDuration: "1–2 Nights",
    tagline: "Centuries of spice trade layered across Portuguese alleys and cafés.",
    summary:
      "Fort Kochi moves at bicycle pace. Under giant rain trees stand cantilevered Chinese fishing nets, 16th-century churches, Mattancherry spice warehouses, and contemporary art spaces.",
    highlights: [
      "Watch the cantilevered cheena vala (Chinese fishing nets) haul in at Vasco da Gama Square at dusk.",
      "Walk Jew Town in Mattancherry for antique brass, cardamom godowns, and the Paradesi Synagogue.",
      "Catch an evening Kathakali makeup-and-performance session and browse Princess Street galleries."
    ],
    reachAndTiming: [
      "45 minutes from Cochin International Airport or a 15-minute Ro-Ro ferry from Ernakulam.",
      "Ideal as Day 1 landing base to recover from flights before heading into the Western Ghats.",
      "December–March hosts the Kochi-Muziris Biennale arts atmosphere and pleasant coastal breezes."
    ],
    insiderNote:
      "Take the public KSRTC water metro or local ferry instead of cabs—it cuts traffic and gives harbor views."
  },
  {
    id: "wayanad",
    index: "04",
    name: "Wayanad",
    region: "North Kerala · Nilgiri Biosphere",
    category: "highlands",
    categoryLabel: "Highlands",
    coordinates: "11.6854° N, 76.1320° E",
    elevation: "700–2,100 m",
    bestWindow: "Oct – May",
    stayDuration: "2 Nights",
    tagline: "Neolithic rock carvings, bamboo forests, and wild coffee estates.",
    summary:
      "Tucked high in Kerala's north-east corner, Wayanad feels wilder and less commercial than southern hill stations—blending prehistoric caves, waterfalls, and misty spice plantations.",
    highlights: [
      "Climb up to Edakkal Caves to inspect 6,000-year-old Neolithic petroglyphs carved in stone.",
      "Trek Chembra Peak's heart-shaped lake trail (daily forest permit capped to protect the ridge).",
      "Spot wild elephants and spotted deer on an early morning Muthanga Wildlife Sanctuary jeep safari."
    ],
    reachAndTiming: [
      "Nearest rail & airport: Kozhikode (Calicut, ~2.5 hours up the scenic Thamarassery Ghat hairpins).",
      "Muthanga safari slots open at 7:00 AM and 3:00 PM; morning mist makes 7:00 AM far more rewarding.",
      "Also shines right after monsoon (September–October) when Soochipara and Meenmutty Falls roar."
    ],
    insiderNote:
      "Chembra Peak permits are limited per day—arrive at the Meppady forest office before 7:30 AM."
  },
  {
    id: "varkala",
    index: "05",
    name: "Varkala",
    region: "Thiruvananthapuram · South Coast",
    category: "backwaters",
    categoryLabel: "Backwaters & Coast",
    coordinates: "8.7379° N, 76.7163° E",
    elevation: "Cliffside",
    bestWindow: "Nov – Mar",
    stayDuration: "2 Nights",
    tagline: "Red laterite cliffs dropping straight onto the Arabian Sea.",
    summary:
      "Unlike Goa's flat shoreline, Varkala rises dramatically on a geological wonder—a 15-million-year-old Cenozoic red cliff promenade lined with quiet cafés, yoga shalas, and golden surf below.",
    highlights: [
      "Walk the North Cliff footpath at sunset overlooking Papanasam Beach and rhythmic Arabian swells.",
      "Kayak through the mangrove tunnel of nearby Kappil Lake where backwaters meet the sea.",
      "Take a dawn beginner surf lesson or visit the 2,000-year-old Janardanaswamy Temple."
    ],
    reachAndTiming: [
      "1 hour north of Trivandrum International Airport (TRV); Varkala Sivagiri station connects by rail.",
      "Stay near South Cliff or Odayam Beach for quiet mornings while keeping North Cliff a 10-minute walk away.",
      "Dry, sunny surf season runs November to March; monsoon (Jun–Aug) turns the cliffs dramatic and quiet."
    ],
    insiderNote:
      "The drive along the narrow strip between Kappil Beach and Edava Lake is one of the finest coastal roads in India."
  }
];

export interface ItineraryDay {
  day: string;
  title: string;
  route: string;
  focus: string;
}

export const fiveDayRoute: ItineraryDay[] = [
  { day: "Day 01", title: "Land in Fort Kochi", route: "COK → Fort Kochi", focus: "Cheena vala sunset, Jew Town spice alleys & coastal dinner." },
  { day: "Day 02", title: "Climb to Munnar", route: "Kochi → Munnar (4h)", focus: "Waterfall stops en route, sunset over tea ridges." },
  { day: "Day 03", title: "Eravikulam & Tea Trails", route: "Munnar", focus: "Dawn Nilgiri tahr trail, Lockheart Gap & estate tasting." },
  { day: "Day 04", title: "Descend to Alleppey", route: "Munnar → Alleppey (4.5h)", focus: "Afternoon shikara canal ride & Vembanad golden hour." },
  { day: "Day 05", title: "Varkala Cliffs & Fly Out", route: "Alleppey → Varkala → TRV", focus: "Morning cliff walk, mangrove kayak & evening flight from Trivandrum." }
];

export const sevenDayRoute: ItineraryDay[] = [
  { day: "Day 01", title: "Wayanad Arrival", route: "CCJ → Wayanad (2.5h)", focus: "Check into a coffee estate; sunset trek near Banasura hills." },
  { day: "Day 02", title: "Caves & Wildlife", route: "Wayanad", focus: "7 AM Muthanga safari followed by Edakkal Caves petroglyphs." },
  { day: "Day 03", title: "Coastal Rail to Kochi", route: "Calicut → Fort Kochi", focus: "Afternoon ferry into Fort Kochi; Chinese fishing nets at dusk." },
  { day: "Day 04", title: "Highlands of Munnar", route: "Kochi → Munnar (4h)", focus: "Scenic ascent into tea country and quiet evening by the valley." },
  { day: "Day 05", title: "Shola Ridges", route: "Munnar", focus: "Early Eravikulam National Park walk and Kolukkumalai sunrise." },
  { day: "Day 06", title: "Alleppey Backwaters", route: "Munnar → Alleppey", focus: "Slow wooden canal boat through Kuttanad rice paddies." },
  { day: "Day 07", title: "Varkala Laterite Cliffs", route: "Alleppey → Varkala → TRV", focus: "Kappil mangrove lagoon, cliffside espresso & departure." }
];
