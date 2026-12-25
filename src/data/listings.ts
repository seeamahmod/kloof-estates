import type { AreaSlug } from "./areas";
import type { PhotoName } from "./photos";

export type HomeType = "house" | "apartment" | "farm";

export const homeTypes: Record<HomeType, string> = { house: "House or villa", apartment: "Apartment or penthouse", farm: "Farm or estate" };

export type Shot = { name: PhotoName; alt: string };

export type Listing = {
  slug: string;
  ref: string;
  area: AreaSlug;
  /** Label above the title, as on the cards in the design */
  place: string;
  title: string;
  badge?: string;
  type: HomeType;
  beds: number;
  baths: number;
  size: number;
  plot?: string;
  parking: string;
  built: string;
  price: number;
  photos: Shot[];
  summary: string;
  story: string[];
  features: string[];
  /** Honest drawbacks, because buyers find them anyway */
  knowFirst: string;
  costs: { rates: number; levy?: number; utilities: number; care: number };
  agent: string;
};

/** The first four are the featured homes on the home page, in design order. */
export const listings: Listing[] = [
  {
    slug: "terraced-glass-house-clifton",
    ref: "KL 2036",
    area: "clifton",
    place: "CLIFTON · SECOND BEACH",
    title: "Terraced glass house above the boulders",
    badge: "SEA VIEW",
    type: "house",
    beds: 5,
    baths: 5,
    size: 620,
    plot: "890 m²",
    parking: "3 covered bays",
    built: "2014, updated 2023",
    price: 64_000_000,
    photos: [
      { name: "listing-clifton", alt: "Three glass terraces above boulders and a white beach in Clifton" },
      { name: "terrace-white", alt: "White covered terrace with low chairs facing the sea" },
      { name: "bedroom-sea", alt: "White bedroom with a wide window onto the ocean" },
      { name: "bedroom-bath", alt: "Bedroom with an oval bath beside floor-to-ceiling glass" },
    ],
    summary: "Three stepped levels of glass and white plaster, with a private path to the sand at Second Beach.",
    story: [
      "The house follows the slope instead of fighting it. You arrive at road level, take the lift down, and each floor opens onto its own terrace with the sea a little closer.",
      "The middle level does the daily work: kitchen, long table, pool. Below it are four bedrooms that wake up to the water. The main suite sits alone on top, away from everyone.",
    ],
    features: ["Lift to all three levels", "Heated 11 m pool", "Private gate to the beach steps", "Inverter with battery backup", "Staff suite with its own entrance", "Sea-grade aluminium windows, replaced in 2023"],
    knowFirst: "There are 64 steps from the lower gate to the beach, and the street is busy on hot weekends.",
    costs: { rates: 38_400, utilities: 9_800, care: 14_500 },
    agent: "helen",
  },
  {
    slug: "cape-dutch-farmhouse-constantia",
    ref: "KL 1987",
    area: "constantia",
    place: "CONSTANTIA · WINELANDS",
    title: "Cape Dutch farmhouse on 1.2 hectares",
    badge: "ON SHOW SUNDAY",
    type: "farm",
    beds: 6,
    baths: 5,
    size: 940,
    plot: "1.2 hectares",
    parking: "2 garages and a barn",
    built: "1820s, glass wing 2019",
    price: 42_750_000,
    photos: [
      { name: "listing-constantia", alt: "White Cape Dutch gable house with a dark glass wing among vines and oaks" },
      { name: "vineyard-mist", alt: "Vineyard rows in morning mist" },
      { name: "kitchen-beams", alt: "Pale kitchen with a beamed ceiling and terracotta floor" },
      { name: "bedroom-doors", alt: "Bedroom with a freestanding bath and doors to the garden" },
    ],
    summary: "A gabled farmhouse with thick walls, a modern glass wing and a small block of Sauvignon Blanc.",
    story: [
      "The old house has yellowwood floors, deep window seats and rooms that stay cool in February. The new wing, clad in dark timber, holds the kitchen and a table for sixteen.",
      "The vines are farmed by a neighbour in exchange for part of the crop. In a good year that means about 900 bottles with your own label on them.",
    ],
    features: ["Borehole with a 20 000 litre tank", "0.4 hectares of Sauvignon Blanc", "Two-bedroom cottage", "Underfloor heating in the new wing", "Heritage approval on file for the 2019 work", "Paddock and tack room"],
    knowFirst: "The gable and front rooms are protected, so changes to them need heritage approval.",
    costs: { rates: 24_100, utilities: 11_200, care: 26_000 },
    agent: "pieter",
  },
  {
    slug: "sunset-lounge-penthouse-bantry-bay",
    ref: "KL 2044",
    area: "bantry-bay-fresnaye",
    place: "BANTRY BAY",
    title: "Penthouse with a sunset lounge",
    badge: "JUST LISTED",
    type: "apartment",
    beds: 4,
    baths: 4.5,
    size: 412,
    parking: "3 basement bays",
    built: "2018",
    price: 38_500_000,
    photos: [
      { name: "listing-bantry", alt: "Low-lit lounge with a long sofa and the sun setting over the sea" },
      { name: "kitchen-dark", alt: "Dark stone kitchen with bar stools and lit shelves" },
      { name: "pool-dusk", alt: "Rooftop pool facing the ocean under a violet sky" },
      { name: "bedroom-grey", alt: "Calm grey bedroom with a low upholstered bed" },
    ],
    summary: "A sea-facing penthouse on one level, with eleven metres of glass that lines up with the winter sunset.",
    story: [
      "The lounge was planned around a single view. In June the sun drops into the sea in the centre of the window. In December it moves to the right-hand pane.",
      "The four bedrooms sit behind the living space, out of the light and the sound of the swell. The roof pool belongs to this apartment alone.",
    ],
    features: ["Private roof deck and pool", "Direct lift access", "Backup generator for the whole building", "Two storerooms", "Double-glazed sea side", "24-hour front desk"],
    knowFirst: "The body corporate does not allow stays shorter than six months.",
    costs: { rates: 21_600, levy: 14_900, utilities: 5_400, care: 3_200 },
    agent: "zanele",
  },
  {
    slug: "timber-family-home-hout-bay",
    ref: "KL 2029",
    area: "hout-bay",
    place: "HOUT BAY · HUGHENDEN",
    title: "Timber family home on the fynbos slope",
    badge: "NEW",
    type: "house",
    beds: 4,
    baths: 3,
    size: 486,
    plot: "2 100 m²",
    parking: "Double garage",
    built: "2016",
    price: 18_900_000,
    photos: [
      { name: "listing-hout", alt: "Black timber house in flowering fynbos above a bay" },
      { name: "kitchen-timber", alt: "Kitchen with timber cabinets under a skylight" },
      { name: "bedroom-arch", alt: "Warm bedroom with plaster walls and a tall window" },
      { name: "bath-view", alt: "Bath in front of a window with a misty mountain view" },
    ],
    summary: "A dark timber house that disappears into the slope, with the whole bay laid out below the deck.",
    story: [
      "From the road you see a roofline and a lot of proteas. Inside, a double-height living room looks across the bay to the Sentinel.",
      "The garden is local fynbos, planted by the owners over eight years. It needs no watering after the second summer, and the sunbirds have noticed.",
    ],
    features: ["12-panel solar system with battery", "Rainwater tanks, 15 000 litres", "Closed-combustion fireplace", "Separate studio with a shower", "Indigenous garden and boma", "Gate to a hiking path"],
    knowFirst: "The timber needs sealing every three years. The last coat went on in March 2025.",
    costs: { rates: 9_700, utilities: 3_100, care: 6_500 },
    agent: "duncan",
  },
  {
    slug: "clifftop-house-ocean-pool-clifton",
    ref: "KL 2041",
    area: "clifton",
    place: "CLIFTON · THE RIDGE",
    title: "Clifftop house with an ocean pool",
    badge: "FILM",
    type: "house",
    beds: 5,
    baths: 5.5,
    size: 710,
    plot: "1 150 m²",
    parking: "4 covered bays",
    built: "2021",
    price: 89_500_000,
    photos: [
      { name: "hero-night", alt: "Clifftop house with a lit pool and Table Mountain at dusk" },
      { name: "concrete-terrace", alt: "Concrete and glass terrace on a cliff path at sunset" },
      { name: "kitchen-concrete", alt: "Raw plaster kitchen with tall windows and a long counter" },
      { name: "terrace-golden", alt: "Stone terrace with two loungers and an olive tree at golden hour" },
    ],
    summary: "Raw concrete, warm timber and a pool that ends where the rocks begin. The home in our Clifton film.",
    story: [
      "The house is one long line along the cliff. Every main room faces the sea, and a covered walk behind them keeps you out of the weather when you cross from one end to the other.",
      "At dusk the pool lights come on before the city does. It is the best twenty minutes of the day here, and the reason we filmed it at that hour.",
    ],
    features: ["18 m ocean-edge pool", "Two living rooms, one with a fireplace", "Wine room for 1 200 bottles", "Lift from the garage", "Solar with 40 kWh of storage", "Fynbos roof garden"],
    knowFirst: "Salt air is hard on everything at this height. Plan for yearly care of the metalwork.",
    costs: { rates: 53_700, utilities: 13_600, care: 22_000 },
    agent: "sipho",
  },
  {
    slug: "long-pool-villa-camps-bay",
    ref: "KL 2038",
    area: "camps-bay",
    place: "CAMPS BAY · THE GLEN",
    title: "Hillside villa with a 20 metre pool",
    type: "house",
    beds: 5,
    baths: 4,
    size: 540,
    plot: "1 320 m²",
    parking: "Triple garage",
    built: "2017",
    price: 32_500_000,
    photos: [
      { name: "villa-pool", alt: "White villa with a long pool on a green cliff above the sea" },
      { name: "pool-loungers", alt: "Row of white loungers beside an infinity pool" },
      { name: "kitchen-light", alt: "Light timber and white kitchen with an island" },
      { name: "bedroom-garden", alt: "Bright bedroom with sliding doors to a garden" },
    ],
    summary: "Two calm floors, one very long pool and a terrace that stays out of the south-easter.",
    story: [
      "The architect turned the house a few degrees away from the sea so that the terrace sits in the wind shadow of the building. You can eat outside on days when your neighbours cannot.",
      "The bedrooms are upstairs and share one deck. The garden level has a guest suite that works well for grandparents, or for a teenager who would like some distance.",
    ],
    features: ["20 m lap pool, solar heated", "Wind-sheltered main terrace", "Guest suite at garden level", "Filtered borehole water", "Home office with a separate door", "Ten-minute walk to the beach"],
    knowFirst: "The driveway is steep. A low sports car will scrape.",
    costs: { rates: 18_900, utilities: 7_200, care: 9_800 },
    agent: "yusuf",
  },
  {
    slug: "palm-court-house-camps-bay",
    ref: "KL 2025",
    area: "camps-bay",
    place: "CAMPS BAY · UPPER ROADS",
    title: "Palm court house with a flat lawn",
    badge: "PRICE REVIEWED",
    type: "house",
    beds: 4,
    baths: 4,
    size: 465,
    plot: "1 040 m²",
    parking: "2 garages, 4 open bays",
    built: "1968, rebuilt 2020",
    price: 27_500_000,
    photos: [
      { name: "camps-modern", alt: "Low modern house with palms, a lawn and stepping stones" },
      { name: "lounge-plaster", alt: "Pale plaster lounge with arches and a curved sofa" },
      { name: "kitchen-green", alt: "Green kitchen with a long timber table and tan chairs" },
    ],
    summary: "A rebuilt mid-century home with the one thing Camps Bay almost never offers: a level garden.",
    story: [
      "The original 1968 frame is still there, along with two palms that are older than the house. Everything else was taken back to the brick and rebuilt in 2020.",
      "Downstairs is one open space that slides away on two sides. Children can go from the kitchen to the lawn without touching a door handle.",
    ],
    features: ["Level lawn of 280 m²", "Rebuilt wiring and plumbing", "Plaster lounge with deep arches", "Heat pump for hot water", "Walk to both Camps Bay schools", "Approved plans for a pool pavilion"],
    knowFirst: "The sea view is from upstairs only. We reviewed the price in November for that reason.",
    costs: { rates: 15_800, utilities: 5_900, care: 7_400 },
    agent: "yusuf",
  },
  {
    slug: "white-villa-fresnaye",
    ref: "KL 2033",
    area: "bantry-bay-fresnaye",
    place: "FRESNAYE · UPPER AVENUES",
    title: "White villa under Lion's Head",
    type: "house",
    beds: 4,
    baths: 3.5,
    size: 398,
    plot: "720 m²",
    parking: "Double garage",
    built: "2019",
    price: 21_900_000,
    photos: [
      { name: "fresnaye-villa", alt: "White two-storey villa with a pool terrace in evening light" },
      { name: "fresnaye-dusk", alt: "White house on a wooded slope with lights on at dusk" },
      { name: "bedroom-green", alt: "Deep green bedroom with brass lamps" },
    ],
    summary: "A family house on a quiet cul-de-sac, with the mountain fence at the end of the garden.",
    story: [
      "Lion's Head fills the kitchen window. On full-moon nights you can watch the line of head torches going up while you wash the dishes.",
      "The house is generous where it counts: a wide staircase, a scullery, and a TV room with a door that closes.",
    ],
    features: ["Pool with a shallow play shelf", "Scullery and separate laundry", "Mountain and sea views", "Inverter for lights and fridges", "Cul-de-sac position", "Fifteen-minute walk to the promenade"],
    knowFirst: "The walk down to the promenade is easy. The walk back is exercise.",
    costs: { rates: 12_600, utilities: 4_800, care: 5_600 },
    agent: "rohan",
  },
  {
    slug: "concrete-pavilion-constantia",
    ref: "KL 2031",
    area: "constantia",
    place: "CONSTANTIA · GREENBELT",
    title: "Concrete pavilion among old trees",
    type: "house",
    beds: 5,
    baths: 4.5,
    size: 580,
    plot: "4 050 m²",
    parking: "Triple garage",
    built: "2015",
    price: 24_500_000,
    photos: [
      { name: "concrete-pavilion", alt: "Long concrete house between tall trees under a grey sky" },
      { name: "lounge-oak", alt: "Oak-panelled lounge with cream sofas and plants" },
      { name: "entrance-stone", alt: "Stone steps and a timber door between dark walls" },
    ],
    summary: "A quiet, long house on an acre, with a gate at the bottom that opens onto the greenbelt.",
    story: [
      "Rain sounds good here. The deep concrete roof keeps the walls dry, and the living room was placed to look into the trees instead of at the neighbours.",
      "A stream marks the lower boundary. The path beyond it leads to three wine farms, which is either a warning or a promise.",
    ],
    features: ["Private greenbelt gate", "Oak-lined living room", "Water-wise garden on a borehole", "Double-glazed throughout", "Study with a garden view", "Space and approval for stables"],
    knowFirst: "It is in one of the wetter pockets of the valley. The drainage was redone in 2022, and we have the report.",
    costs: { rates: 13_900, utilities: 6_300, care: 12_400 },
    agent: "nomsa",
  },
  {
    slug: "cantilever-house-hout-bay",
    ref: "KL 2022",
    area: "hout-bay",
    place: "HOUT BAY · HARBOUR HEIGHTS",
    title: "Cantilevered cedar house over the bay",
    type: "house",
    beds: 3,
    baths: 3,
    size: 312,
    plot: "1 480 m²",
    parking: "2 covered bays",
    built: "2020",
    price: 14_250_000,
    photos: [
      { name: "cantilever", alt: "Cedar house on a concrete base glowing at night above the sea" },
      { name: "lounge-double", alt: "Double-height lounge with a steel stair and skylights" },
      { name: "bedroom-white-arch", alt: "White bedroom with a vaulted ceiling and a low timber bed" },
    ],
    summary: "A cedar box balanced on one concrete leg, with the harbour lights underneath.",
    story: [
      "The plot was considered too steep to build on, which is why it was still empty in 2018. The answer was to touch the ground once and let the house reach out over it.",
      "Three bedrooms, each with its own bathroom, make it as good for sharing as for family life.",
    ],
    features: ["Engineer's certificate on file", "Steel stair and double-height lounge", "Triple-glazed bay window", "Heat pump and solar", "Outdoor shower and board store", "Five minutes to the harbour"],
    knowFirst: "There is no lawn at all. The nearest grass is the park down the road.",
    costs: { rates: 7_900, utilities: 2_900, care: 4_100 },
    agent: "duncan",
  },
  {
    slug: "garden-apartment-camps-bay",
    ref: "KL 2040",
    area: "camps-bay",
    place: "CAMPS BAY · VICTORIA ROAD",
    title: "Garden apartment in a block of eight",
    badge: "NEW",
    type: "apartment",
    beds: 2,
    baths: 2,
    size: 128,
    parking: "2 basement bays",
    built: "2016",
    price: 11_900_000,
    photos: [
      { name: "apartment-block", alt: "White apartment block with deep balconies above a lawn and pool" },
      { name: "kitchen-cream", alt: "Compact cream kitchen with a timber floor" },
      { name: "rent-balcony", alt: "Tall doors opening from a bedroom to a sea-view balcony" },
    ],
    summary: "Ground-floor living with its own strip of garden, one road back from the beach.",
    story: [
      "Most apartments here give you a balcony. This one gives you a door to the grass and a shared pool ten steps away.",
      "The building has only eight homes, a healthy reserve fund and minutes that make dull reading. That is exactly what you want from minutes.",
    ],
    features: ["Private garden of 40 m²", "Shared pool", "Short stays allowed by the rules", "Storeroom", "Fibre and backup power", "Four-minute walk to the sand"],
    knowFirst: "You will hear Victoria Road in season. The bedrooms face the quiet side.",
    costs: { rates: 6_800, levy: 5_950, utilities: 2_100, care: 900 },
    agent: "sipho",
  },
  {
    slug: "veranda-house-constantia",
    ref: "KL 2019",
    area: "constantia",
    place: "CONSTANTIA · LOWER VALLEY",
    title: "Veranda house with a wide lawn",
    type: "house",
    beds: 4,
    baths: 3,
    size: 420,
    plot: "3 200 m²",
    parking: "Double garage",
    built: "1994",
    price: 12_800_000,
    photos: [
      { name: "veranda-home", alt: "Single-storey house with a deep veranda facing a large lawn at sunset" },
      { name: "journal-steps", alt: "Pale stone steps leading to a front door between plants" },
      { name: "lounge-oak", alt: "Panelled sitting room with cream sofas" },
    ],
    summary: "An easy single-storey family home with room for a cricket pitch, and evidence that there was one.",
    story: [
      "Everything is on one floor and wrapped in a veranda three metres deep. In summer the family who live here eat every meal outside.",
      "It has not been modernised for show. The kitchen is from 2009 and works. If you want to change it, the bones and the budget allow for it.",
    ],
    features: ["Single storey, no steps", "Veranda on three sides", "Mature oaks and a level lawn", "Flatlet with its own entrance", "Close to the M3", "Room to extend within the building lines"],
    knowFirst: "You can hear the M3 faintly in the front garden, but not in the house.",
    costs: { rates: 7_300, utilities: 4_200, care: 6_900 },
    agent: "carla",
  },
];

export const featured = listings.slice(0, 4);
export const listingBySlug = (slug?: string) => listings.find((l) => l.slug === slug);
export const listingsIn = (area: AreaSlug) => listings.filter((l) => l.area === area);

/* ---- Search -------------------------------------------------------- */

export type Filters = { area: string; type: string; price: string; beds: string; sort: string };

export const noFilters: Filters = { area: "", type: "", price: "", beds: "", sort: "" };

const seaboard: AreaSlug[] = ["clifton", "camps-bay", "bantry-bay-fresnaye"];

const priceBands: Record<string, [number, number]> = { "under-15": [0, 15e6], "15-40": [15e6, 40e6], "over-40": [40e6, Infinity] };

export const filterOptions = {
  area: [
    { value: "atlantic-seaboard", label: "Atlantic Seaboard" },
    { value: "clifton", label: "Clifton" },
    { value: "camps-bay", label: "Camps Bay" },
    { value: "bantry-bay-fresnaye", label: "Bantry Bay and Fresnaye" },
    { value: "constantia", label: "Constantia" },
    { value: "hout-bay", label: "Hout Bay" },
  ],
  type: Object.entries(homeTypes).map(([value, label]) => ({ value, label })),
  price: [
    { value: "under-15", label: "Up to R 15m" },
    { value: "15-40", label: "R 15m to R 40m" },
    { value: "over-40", label: "Over R 40m" },
  ],
  beds: [
    { value: "2", label: "2 or more" },
    { value: "3", label: "3 or more" },
    { value: "4", label: "4 or more" },
    { value: "5", label: "5 or more" },
  ],
  sort: [
    { value: "price-down", label: "Highest price" },
    { value: "price-up", label: "Lowest price" },
    { value: "size", label: "Largest home" },
  ],
};

export function searchListings(f: Filters) {
  const band = priceBands[f.price];
  const found = listings.filter(
    (l) =>
      (!f.area || (f.area === "atlantic-seaboard" ? seaboard.includes(l.area) : l.area === f.area)) &&
      (!f.type || l.type === f.type) &&
      (!band || (l.price >= band[0] && l.price <= band[1])) &&
      (!f.beds || l.beds >= Number(f.beds)),
  );
  if (f.sort === "price-down") found.sort((a, b) => b.price - a.price);
  if (f.sort === "price-up") found.sort((a, b) => a.price - b.price);
  if (f.sort === "size") found.sort((a, b) => b.size - a.size);
  return found;
}
