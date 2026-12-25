import type { PhotoName } from "./photos";

export type AreaSlug = "camps-bay" | "clifton" | "bantry-bay-fresnaye" | "constantia" | "hout-bay";

export type Area = {
  slug: AreaSlug;
  name: string;
  /** Used in buttons: "Read the Camps Bay guide" */
  short: string;
  median: string;
  days: string;
  caption: string;
  photo: PhotoName;
  alt: string;
  second: { photo: PhotoName; alt: string };
  city: string;
  agent: string;
  headline: string;
  intro: string;
  notes: { title: string; text: string }[];
  suits: string[];
  thinkTwice: string[];
  streets: { name: string; text: string }[];
};

/** In the order the home page lists them. */
export const areas: Area[] = [
  {
    slug: "camps-bay",
    name: "Camps Bay",
    short: "Camps Bay",
    median: "R 24.8m",
    days: "44 days",
    caption: "Camps Bay · 12 minutes to the city · Blue Flag beach",
    photo: "camps-bay",
    alt: "Camps Bay beach curving below the Twelve Apostles in late sun",
    second: { photo: "villa-pool", alt: "Modern villa with a long pool above the sea" },
    city: "12 minutes",
    agent: "yusuf",
    headline: "Living in Camps Bay: beach, palms and a mountain at your back",
    intro: "Camps Bay is a proper suburb that happens to have a famous beach. Behind the restaurants on Victoria Road there are schools, a sports club and families who have been on the same street for forty years. The higher you go, the quieter it gets.",
    notes: [
      { title: "Prices", text: "Height and level access set the price. A flat plot above Geneva Drive with an open view can cost twice as much as the house next door that sits behind a neighbour's roof. Homes on the beachfront carry a premium and a parking problem." },
      { title: "School runs", text: "Camps Bay has its own primary and high school, and most children in the lower streets walk. For schools in the City Bowl, leave before 07:10 and go over Kloof Nek. Ten minutes later the same trip takes half an hour." },
      { title: "Wind", text: "The south-easter pours over the Twelve Apostles in summer and hits hardest in the middle streets. Look for a second outdoor space on the north side. If a home has only one terrace, visit it on a windy afternoon." },
      { title: "Traffic", text: "Victoria Road is slow on every hot weekend from November to Easter. Residents use Camps Bay Drive and Kloof Nek instead. The MyCiTi bus runs to the city and is often the easier choice in season." },
      { title: "Coffee and errands", text: "The strip has the sea view, but the small centre at the top of the village has the better flat white, the pharmacy and somewhere to park." },
    ],
    suits: ["Families who want to walk to school and to the sea", "Buyers who will use the house all year", "Owners who want strong holiday rental demand"],
    thinkTwice: ["You dislike steep driveways", "You need to be in the city by 08:00 without planning for it"],
    streets: [
      { name: "The Glen side", text: "Older plots, big trees and some shelter from the wind." },
      { name: "Below the Drive", text: "Close to the beach and the noise, with the flattest walks." },
      { name: "The upper roads", text: "Long views and quiet nights. You will drive for milk." },
    ],
  },
  {
    slug: "clifton",
    name: "Clifton",
    short: "Clifton",
    median: "R 46.0m",
    days: "61 days",
    caption: "Clifton · 10 minutes to the city · Four sheltered beaches",
    photo: "listing-clifton",
    alt: "Terraced glass house above granite boulders and a small white beach",
    second: { photo: "concrete-terrace", alt: "Concrete terrace on a cliff at sunset" },
    city: "10 minutes",
    agent: "helen",
    headline: "Living in Clifton: four beaches, very few front doors",
    intro: "Clifton is a cliff with homes attached. There are four small beaches divided by granite boulders, a handful of roads and never more than a few properties for sale at once. People buy here for the shelter and the water, then stay for the community on the steps.",
    notes: [
      { title: "Prices", text: "This is the most expensive ground we sell. Bungalows on the sand rarely come to market. Above Victoria Road the price depends on parking, lift access and how many steps lie between the car and the kitchen." },
      { title: "School runs", text: "There is no school in Clifton itself. Families look to Camps Bay, Sea Point and the City Bowl, all within a quarter of an hour outside peak time." },
      { title: "Wind", text: "The best reason to live here. Lion's Head blocks most of the south-easter, so the beaches can be calm while Camps Bay is blowing. Winter north-westers do arrive, and with salt. Ask how old the window frames are." },
      { title: "Traffic", text: "Victoria Road is the only way in and out. On a hot Saturday you will want to be parked before ten. A home with two covered bays is worth more here than one with a third bathroom." },
      { title: "Coffee and errands", text: "Clifton has almost no shops, and residents like it that way. Sea Point's Main Road is five minutes away and has everything." },
    ],
    suits: ["Swimmers and early risers", "Lock-up-and-go owners", "Buyers who think in decades"],
    thinkTwice: ["Anyone in the household struggles with stairs", "You need a garden at the same level as the house"],
    streets: [
      { name: "The bungalows", text: "Timber homes on the beach paths. No road, no cars and strict building limits." },
      { name: "Above Victoria Road", text: "Apartments and houses with private lifts and wide sunsets." },
      { name: "The Ridge", text: "Higher and calmer, with a view towards Lion's Head as well as the sea." },
    ],
  },
  {
    slug: "bantry-bay-fresnaye",
    name: "Bantry Bay and Fresnaye",
    short: "Bantry Bay",
    median: "R 21.5m",
    days: "39 days",
    caption: "Bantry Bay · 9 minutes to the city · Calm in the south-easter",
    photo: "bantry-promenade",
    alt: "White homes beside a stone walkway along a calm blue sea",
    second: { photo: "fresnaye-dusk", alt: "White villa on a wooded slope with its lights on at dusk" },
    city: "9 minutes",
    agent: "zanele",
    headline: "Living in Bantry Bay and Fresnaye: calm air, close to town",
    intro: "Two suburbs that share a hillside. Bantry Bay is mostly apartments stacked above the rocks. Fresnaye climbs behind it in long, straight avenues of family homes. Both sit in the lee of Lion's Head, and both are a short walk from the Sea Point promenade.",
    notes: [
      { title: "Prices", text: "Bantry Bay is priced by floor and by outlook. In Fresnaye the lower avenues trade on convenience and the top ones on view. It is the fastest-selling area on our list, so have your bank letter ready before the first viewing." },
      { title: "School runs", text: "Primary and high schools in Sea Point are close enough to walk to from the lower avenues. City Bowl schools are ten to fifteen minutes away over Kloof or High Level Road." },
      { title: "Wind", text: "Bantry Bay is known as one of the calmest spots in the city when the south-easter blows. Upper Fresnaye gets more air. Winter swell is loud on the rocks, which some people love and others cannot sleep through." },
      { title: "Traffic", text: "Beach Road and High Level Road both reach the city without a highway. MyCiTi buses run along the Sea Point side. Street parking in the lower avenues fills up by early evening." },
      { title: "Coffee and errands", text: "Walk down to Regent Road and Main Road for bakeries, grocers and a late pharmacy. You can live here without using the car during the week." },
    ],
    suits: ["Apartment buyers who want a sea view without the wind", "Families who want space near the promenade", "Professionals who work in the city"],
    thinkTwice: ["You want a large, flat garden", "You are not ready to read a body corporate budget"],
    streets: [
      { name: "The sea side", text: "Apartments above the rocks. Sound and light change by the hour." },
      { name: "Lower avenues", text: "Older homes and easy walks. Good bones, small garages." },
      { name: "Upper avenues", text: "Large homes under the mountain fence, with steep streets to match." },
    ],
  },
  {
    slug: "constantia",
    name: "Constantia",
    short: "Constantia",
    median: "R 18.2m",
    days: "52 days",
    caption: "Constantia · 20 minutes to the city · Wine farms and old oaks",
    photo: "constantia-vines",
    alt: "Green vineyard rows below a mountain with low cloud",
    second: { photo: "vineyard-mist", alt: "Vineyard path in morning mist with mountains behind" },
    city: "20 minutes",
    agent: "pieter",
    headline: "Living in Constantia: oak trees, vineyards and room to breathe",
    intro: "Constantia has been farmed since the 1680s and still feels like it. Plots are measured in thousands of square metres, the greenbelts connect one valley to the next, and the loudest thing on most roads is a guinea fowl. You trade the sea view for space and seasons.",
    notes: [
      { title: "Prices", text: "You pay for land first and for the house second. Plots of 4 000 m² are common in the upper part of the valley. Check for subdivision limits and heritage status, as both affect what you can do later." },
      { title: "School runs", text: "Several private and government schools lie within fifteen minutes, in Constantia itself and in Wynberg, Rondebosch and Tokai. Traffic on Ladies Mile starts to build at 07:15." },
      { title: "Wind", text: "The south-easter reaches Constantia before it has climbed the mountain, and old trees and hedges take the edge off it. What you get more of is rain. Upper Constantia is among the wetter parts of the city in winter, so look at gutters, drainage and damp." },
      { title: "Traffic", text: "The M3 is quick outside peak time and patient work inside it. Constantia Nek connects you to Hout Bay, and on Sundays to a queue of people going for lunch." },
      { title: "Coffee and errands", text: "Constantia Village covers the weekly shop. Wine estates and farm stalls handle everything that makes you late for it." },
    ],
    suits: ["Families with children, dogs or horses", "Gardeners with patience", "Anyone who works from home and wants quiet"],
    thinkTwice: ["You want to walk to a restaurant", "You have not budgeted for a gardener and for pool care"],
    streets: [
      { name: "Upper Constantia", text: "Large plots near the wine farms, cool in summer and wet in winter." },
      { name: "The greenbelts", text: "Homes that open onto shared paths and streams." },
      { name: "Lower Constantia", text: "Smaller plots, closer to the M3, with better value per square metre." },
    ],
  },
  {
    slug: "hout-bay",
    name: "Hout Bay",
    short: "Hout Bay",
    median: "R 9.6m",
    days: "47 days",
    caption: "Hout Bay · 25 minutes to the city · Working harbour",
    photo: "hout-cliffs",
    alt: "Steep golden slopes falling to a grey-blue sea",
    second: { photo: "hout-yachts", alt: "Yachts at anchor on calm water under small clouds" },
    city: "25 minutes",
    agent: "duncan",
    headline: "Living in Hout Bay: a harbour town inside the city",
    intro: "Hout Bay has its own valley, its own harbour and its own opinions. Mountains close it off on three sides, which keeps prices lower than on the rest of the coast and keeps the community tight. If you like the idea of a village, you will like it here.",
    notes: [
      { title: "Prices", text: "This is where your money goes furthest on our map. A family house with a garden costs less than a two-bedroom apartment in Clifton. Timber homes need regular sealing, so ask for the maintenance history." },
      { title: "School runs", text: "The valley has its own schools, including an international school, so many families never leave for the morning run. For schools over the Nek, allow forty minutes at peak time." },
      { title: "Wind", text: "Hout Bay is windy, and the beach gets the full south-easter. Homes against the western slopes and in the valley floor are far calmer. Visit in the afternoon, which is when it blows." },
      { title: "Traffic", text: "There are three ways out: Suikerbossie Hill, Constantia Nek and Chapman's Peak Drive, which is a toll road and closes in bad weather. Learn all three." },
      { title: "Coffee and errands", text: "The harbour has the fish and the weekend market. The village centre has two supermarkets, and the staff will know your name by the second month." },
    ],
    suits: ["First-time buyers of a house with a garden", "People who paddle, surf or keep horses", "Remote workers"],
    thinkTwice: ["You commute to the city every day at 08:00", "You are sensitive to wind"],
    streets: [
      { name: "The valley floor", text: "Leafy, sheltered and close to the schools." },
      { name: "The western slopes", text: "Bay views and timber homes among the fynbos." },
      { name: "Beach side", text: "Walk to the sand. Accept the wind." },
    ],
  },
];

export const areaBySlug = (slug?: string) => areas.find((a) => a.slug === slug);
export const areaName = (slug: AreaSlug) => areaBySlug(slug)!.name;
