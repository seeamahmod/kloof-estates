import type { PhotoName } from "./photos";

export type Story = { name: string; line: string; quote: string; results: [string, string][]; photo: { name: PhotoName; alt: string; portrait?: boolean } };

/** Twelve, as the counter on the home page says. The first one is the design's own. */
export const stories: Story[] = [
  {
    name: "Thandiwe Mokoena",
    line: "SOLD A FAMILY HOME IN FRESNAYE · 2026",
    quote: "They told us the truth about our price on day one. We sold in 26 days, above asking, and never once felt rushed.",
    results: [["26 days", "on the market"], ["101%", "of asking price"], ["3 offers", "in the first week"]],
    photo: { name: "thandiwe", alt: "Thandiwe Mokoena in a bright living room", portrait: true },
  },
  {
    name: "Gareth and Lwazi",
    line: "BOUGHT THEIR FIRST HOUSE IN HOUT BAY · 2025",
    quote: "Duncan made us come back at three in the afternoon, when the wind was up. We bought a different house because of it, and we thank him every summer.",
    results: [["7 viewings", "two of them in the wind"], ["1 offer", "accepted"]],
    photo: { name: "client-gareth-lwazi", alt: "Gareth and Lwazi laughing at a photo on a phone", portrait: true },
  },
  {
    name: "Ingrid Sørensen",
    line: "BOUGHT IN CAMPS BAY FROM OSLO · 2026",
    quote: "I signed most of it at my own kitchen table. Priya sent one page a week with what had been done, what came next and what it would cost.",
    results: [["11 weeks", "from offer to transfer"], ["2 flights", "in total"]],
    photo: { name: "client-ingrid", alt: "Ingrid Sørensen in a dark coat in front of stone steps", portrait: true },
  },
  {
    name: "The Fortuin family",
    line: "SOLD A FARMHOUSE IN CONSTANTIA · 2024",
    quote: "It had been in the family for sixty years. Pieter sat with my mother for a whole morning before he took a single photo.",
    results: [["68 days", "on the market"], ["97%", "of asking price"]],
    photo: { name: "vineyard-mist", alt: "Vineyard rows in the mist" },
  },
  {
    name: "Naledi Botha",
    line: "LETS OUT AN APARTMENT IN SEA POINT · SINCE 2022",
    quote: "I live in Durban and have not been to the apartment for two years. The statement arrives on the second of every month, and that is all I need to know.",
    results: [["2 tenants", "in four years"], ["9 days", "empty in total"]],
    photo: { name: "client-naledi", alt: "Naledi Botha with round glasses, smiling at a desk", portrait: true },
  },
  {
    name: "Marco Ferreira",
    line: "SOLD AN APARTMENT IN BANTRY BAY · 2025",
    quote: "Two other agents quoted a higher number. Zanele showed me what the four units below mine had really sold for. She was right to within one percent.",
    results: [["31 days", "on the market"], ["99%", "of asking price"]],
    photo: { name: "client-marco", alt: "Marco Ferreira in a white shirt against a sunlit wall", portrait: true },
  },
  {
    name: "Aisha and Dawood Parker",
    line: "BOUGHT IN UPPER CONSTANTIA · 2023",
    quote: "Nomsa told us not to buy the first house we loved. The damp report proved her point. The second one is better, and dry.",
    results: [["4 months", "of looking"], ["R 1.1m", "saved on repairs"]],
    photo: { name: "client-aisha-dawood", alt: "Aisha and Dawood Parker standing side by side", portrait: true },
  },
  {
    name: "Colin Hartley",
    line: "SOLD A BUNGALOW IN CLIFTON · 2024",
    quote: "Helen never put up a board. She made nine phone calls and showed it four times. The neighbours found out at the farewell drinks.",
    results: [["9 calls", "and no advert"], ["12 days", "to a signed offer"]],
    photo: { name: "client-colin", alt: "Colin Hartley in a knitted cardigan in a garden", portrait: true },
  },
  {
    name: "Refilwe Masondo",
    line: "RENTS A HOUSE IN BISHOPSCOURT · SINCE 2025",
    quote: "The geyser burst at six on a Sunday morning. Themba was at the door before eight, with a plumber and with coffee.",
    results: [["2 hours", "to a repair"], ["3 years", "on the lease"]],
    photo: { name: "client-refilwe", alt: "Refilwe Masondo smiling in a busy studio", portrait: true },
  },
  {
    name: "Jean-Luc Moreau",
    line: "BOUGHT OFF PLAN IN HOUT BAY · 2026",
    quote: "Mei read me the levy forecast out loud over the phone. Nobody had ever done that. It was dull, and it was the reason I trusted her.",
    results: [["1 of 6", "homes in the row"], ["0", "surprises so far"]],
    photo: { name: "client-jean-luc", alt: "Jean-Luc Moreau with a newspaper and a cup of coffee", portrait: true },
  },
  {
    name: "Busi and Karl Meyer",
    line: "SOLD AND BOUGHT IN CAMPS BAY · 2025",
    quote: "We moved four streets with two children and a tortoise. Both transfers registered on the same morning, which I am told takes some doing.",
    results: [["Same day", "for both transfers"], ["38 days", "on the market"]],
    photo: { name: "client-busi-karl", alt: "Busi and Karl Meyer on a sofa, reading together", portrait: true },
  },
  {
    name: "Winston Okafor",
    line: "BOUGHT IN FRESNAYE · 2024",
    quote: "Rohan pointed at a wall and said it would cost me R 400 000 within five years. We took it off the price. The wall is fine now, and so are we.",
    results: [["R 400 000", "off the price"], ["6 weeks", "of negotiation"]],
    photo: { name: "client-winston", alt: "Winston Okafor in a flat cap among green leaves", portrait: true },
  },
];
