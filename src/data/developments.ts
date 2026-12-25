import type { Shot } from "./listings";

export type Development = { id: string; place: string; name: string; line: string; text: string; homes: string; from: string; ready: string; stage: number; plans: { type: string; size: string; price: string }[]; ask: string; photo: Shot };

export const stages = ["Planning approved", "Ground works", "Structure", "Finishes", "Handover"];

export const developments: Development[] = [
  {
    id: "terrace-house",
    place: "FRESNAYE",
    name: "Terrace House",
    line: "Nine apartments, each with a planted terrace as deep as its living room",
    text: "A small building on a corner plot, set back on every floor so that nobody looks down onto anybody. The planting is watered with grey water from the building itself.",
    homes: "9 apartments",
    from: "From R 9 800 000",
    ready: "Second quarter of 2028",
    stage: 1,
    plans: [
      { type: "2 bed, garden level", size: "134 m²", price: "R 9 800 000" },
      { type: "3 bed, middle floors", size: "188 m²", price: "R 16 400 000" },
      { type: "4 bed, top floor", size: "276 m²", price: "R 29 500 000" },
    ],
    ask: "Ask who maintains the terrace planting. Here it is the body corporate, and it is in the levy.",
    photo: { name: "dev-terraces", alt: "Small white apartment building with planted terraces at dusk" },
  },
  {
    id: "protea-row",
    place: "HOUT BAY",
    name: "Protea Row",
    line: "Six courtyard homes on the valley floor",
    text: "Six houses in a row, each turned around its own courtyard to stay out of the wind. Solar, storage and rainwater tanks are part of the price, not extras on the last page.",
    homes: "6 houses",
    from: "From R 7 950 000",
    ready: "Third quarter of 2027",
    stage: 3,
    plans: [
      { type: "3 bed, middle", size: "192 m²", price: "R 7 950 000" },
      { type: "3 bed, end of row", size: "206 m²", price: "R 8 600 000" },
      { type: "4 bed, corner", size: "248 m²", price: "R 10 250 000" },
    ],
    ask: "Ask to see the levy forecast for year three, not for year one.",
    photo: { name: "dev-row", alt: "White and timber courtyard house with a planted entrance" },
  },
  {
    id: "the-grid",
    place: "SEA POINT",
    name: "The Grid",
    line: "Twenty-eight practical apartments, two streets from the promenade",
    text: "An honest building for people who want to live near the sea and walk to work. Well-planned apartments, deep window sills and a shared laundry line on the roof, because the wind is free.",
    homes: "28 apartments",
    from: "From R 4 200 000",
    ready: "First quarter of 2027",
    stage: 4,
    plans: [
      { type: "1 bed", size: "58 m²", price: "R 4 200 000" },
      { type: "2 bed", size: "84 m²", price: "R 6 350 000" },
      { type: "2 bed with study", size: "97 m²", price: "R 7 400 000" },
    ],
    ask: "Ask about parking. There are 28 homes and 24 bays, so four will be sold without one.",
    photo: { name: "dev-yard", alt: "Pale brick apartment building with dark balconies" },
  },
];
