import type { PhotoName } from "./photos";

export type Block = { h?: string; p?: string[]; list?: string[] };

export type Article = {
  slug: string;
  topic: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  author: string;
  date: string;
  dateLabel: string;
  minutes: number;
  photo: PhotoName;
  alt: string;
  body: Block[];
  takeaway: string;
  next: { to: string; label: string };
};

export const articles: Article[] = [
  {
    slug: "what-happens-in-the-first-26-days",
    topic: "Selling",
    title: "What happens in the first 26 days of a good sale",
    seoTitle: "How to sell a Cape Town home in the first month",
    seoDescription: "A day-by-day look at a well-planned Cape Town home sale: what to fix before launch, who sees it first and how to read the offers in week three.",
    intro: "Most homes get more attention in their first three weeks than in the three months that follow. Here is how to use that time, day by day.",
    author: "helen",
    date: "2026-11-27",
    dateLabel: "27 November 2026",
    minutes: 4,
    photo: "journal-sold",
    alt: "Modern stone and timber house with a small sold sign at the gate",
    body: [
      { h: "Before day one: fix the small things", p: ["Buyers forgive an old kitchen. They do not forgive a dripping tap, because it makes them wonder what else has been left. Walk through your home with a notepad and pretend you are paying for it. Then fix everything on the list that costs less than R 2 000.", "Do your certificates now as well. If the electrician finds a problem in week eight, it holds up transfer. If he finds it before launch, it is a Tuesday afternoon."] },
      { h: "Days 1 to 7: the quiet week", p: ["Your home goes to registered buyers first. These are people who have already seen what is on the market and know what they want. They ask harder questions than the public does, and they make up their minds faster.", "This week also tests the price. If ten well-matched buyers come and nobody returns for a second look, the price is wrong. It is better to hear that in private."] },
      { h: "Days 8 to 17: the open market", p: ["Now the film, the photos and the show day do their work. Keep the house ready but not sterile. A bowl of lemons is fine. Three bowls of lemons is a set.", "Go out during viewings. People talk more freely when the owner is not in the next room, and what they say is useful to you."] },
      { h: "Days 18 to 26: reading the offers", p: ["The highest number is not always the best offer. Look at these four things in this order:"], list: ["Is the money there, or does it depend on selling another home?", "How long are the conditions, and do they have dates?", "Does the occupation date suit you?", "Only then: what is the price?"] },
      { p: ["A clean offer at 98% of asking, with the bond already approved, usually beats a full-price offer that needs three other things to go right first."] },
    ],
    takeaway: "Spend your effort before the launch. After day 26 you are mostly answering for what you did, or did not do, before day one.",
    next: { to: "/sell", label: "See how we sell" },
  },
  {
    slug: "transfer-duty-explained",
    topic: "Buying",
    title: "Transfer duty, explained with real numbers",
    seoTitle: "Transfer duty in South Africa: 2027 rates explained",
    seoDescription: "Who pays transfer duty, when it is due and what it costs on homes from R 5m to R 40m, using the SARS table for the 2027 tax year with examples.",
    intro: "It is the largest cost most buyers forget to plan for. The rules are simple once you see them applied to a price.",
    author: "priya",
    date: "2026-12-04",
    dateLabel: "4 December 2026",
    minutes: 3,
    photo: "journal-bay",
    alt: "Wide turquoise bay with low mountains behind",
    body: [
      { h: "Who pays, and when", p: ["The buyer pays. The conveyancer collects the money and pays it to SARS, and the Deeds Office will not register the home in your name without proof. It is due within six months of the date you buy, and interest is added after that. In practice you pay it a few weeks after signing."] },
      { h: "How the steps work", p: ["The rate goes up in bands, as income tax does. You pay nothing on the first R 1 210 000. Above that you pay 3%, then 6%, 8%, 11% and finally 13% on the part above R 13 310 000. Each rate only applies to the slice of the price inside its band."] },
      { h: "Three examples", list: ["A home at R 5 000 000: R 327 356, or about 6.5% of the price", "A home at R 11 900 000: R 1 086 356, or about 9.1%", "A home at R 38 500 000: R 4 516 156, or about 11.7%"], p: ["These figures use the SARS table for the 2027 tax year, which is unchanged from the table that took effect on 1 April 2025."] },
      { h: "When you do not pay it", p: ["If you buy from a developer who is registered for VAT, VAT is part of the price and there is no transfer duty on top. Always ask which of the two applies before you compare a new apartment with an older one. A price that looks higher can turn out to be cheaper."] },
      { h: "What it does not cover", p: ["Transfer duty is a tax. The conveyancer's fee, the Deeds Office fee and the cost of registering a bond come on top. Ask for all of them in one written quote before you sign the offer, not after."] },
    ],
    takeaway: "Work out the duty before you fall for the house. Our calculator does it in one step.",
    next: { to: "/invest#duty", label: "Open the calculator" },
  },
  {
    slug: "a-street-by-street-guide-to-the-south-easter",
    topic: "Areas",
    title: "The south-easter: where it blows and where it does not",
    seoTitle: "Cape Town wind guide: which suburbs are sheltered",
    seoDescription: "Where the summer south-easter hits and where it leaves you alone, from Clifton to Hout Bay, with five checks to make before you buy a home.",
    intro: "Two terraces with the same view can live completely different lives in January. The wind decides which one you will use.",
    author: "duncan",
    date: "2026-10-16",
    dateLabel: "16 October 2026",
    minutes: 4,
    photo: "journal-wind",
    alt: "Dark sea breaking white between steep rocks under a heavy sky",
    body: [
      { h: "What it is", p: ["From about October to March, a strong wind from the south-east arrives over False Bay, climbs the mountain and drops down the other side. Locals call it the Cape Doctor, because it clears the air. It also clears the garden table."] },
      { h: "The sheltered side", p: ["Clifton and Bantry Bay sit behind Lion's Head, which takes most of the force. This is why the beaches there can be calm while a towel in Camps Bay needs a rock on each corner. Lower Fresnaye does well too. Constantia meets the wind before it has climbed the mountain, and its old trees and hedges take the edge off."] },
      { h: "The windy side", p: ["In Camps Bay the air falls down the slopes in bursts and lands on the middle streets. Hout Bay funnels it across the beach, although the western slopes and the valley floor are far calmer. Llandudno changes from one corner to the next."] },
      { h: "Five things to check", list: ["Visit after 14:00 on a windy day. Mornings tell you nothing.", "Look at the trees. If they all lean the same way, so will your umbrella.", "Find the second outdoor space. Good homes here have a summer side and a winter side.", "Open and close the largest sliding door. If it whistles now, it will sing in January.", "Ask the neighbours what they have bolted down."] },
      { h: "What can be fixed", p: ["Glass screens help on a balcony, but on an open terrace they can make the gusts worse. Dense planting works better and takes about three years. The most effective fix is a building that was turned the right way in the first place, and you can see that from the street."] },
    ],
    takeaway: "Never buy a terrace you have only seen in still air.",
    next: { to: "/areas", label: "Compare the areas" },
  },
  {
    slug: "certificates-every-seller-needs",
    topic: "Selling",
    title: "The certificates every Cape Town seller needs",
    seoTitle: "Compliance certificates to sell a Cape Town home",
    seoDescription: "Electrical, water, gas, electric fence and beetle: which certificates a Cape Town seller needs, what each one checks and when to book them.",
    intro: "Five pieces of paper, and usually one of them is missing in the week it matters. Here is the list and the order to do it in.",
    author: "rohan",
    date: "2026-09-18",
    dateLabel: "18 September 2026",
    minutes: 3,
    photo: "journal-steps",
    alt: "Pale steps rising between plants to a front door",
    body: [
      { h: "Electrical", p: ["Needed for every home with an electrical installation. A registered electrician checks the distribution board, the earthing and the wiring. For a sale it must not be older than two years, and it no longer counts if work has been done since. Solar and battery systems have to be covered too, and this is where most homes fail at the moment."] },
      { h: "Water", p: ["The City of Cape Town has its own rule. A plumber confirms that the meter registers, that there are no leaks and that rainwater or borehole water cannot flow back into the city supply. If you have a tank, check that connection first."] },
      { h: "Gas", p: ["If you have a gas hob, a fireplace or a geyser with a fixed installation, you need a new certificate each time the home changes hands. Bottles that stand too close to a window are the usual reason for failing."] },
      { h: "Electric fence", p: ["Only if you have one. A certificate can be passed on to the next owner as long as the system has not been changed since it was issued."] },
      { h: "Beetle", p: ["No law requires it, but on the coast many buyers and banks do. The inspector looks for wood-boring beetles in accessible timber. It matters most for homes with timber floors and old roof trusses."] },
      { h: "The order that works", list: ["Book the electrician first, because repairs take the longest", "Do water and gas in the same week", "Leave the beetle inspection until the offer asks for it", "Keep every invoice, as buyers trust them more than certificates"], p: ["For most homes the whole set costs between R 8 000 and R 15 000 before repairs."] },
    ],
    takeaway: "Book the electrician on the day you decide to sell, not on the day you accept an offer.",
    next: { to: "/valuation", label: "Book a valuation" },
  },
  {
    slug: "buying-a-cape-town-home-from-abroad",
    topic: "Buying from abroad",
    title: "Buying from abroad: the paperwork in plain words",
    seoTitle: "Buying Cape Town property from abroad: a guide",
    seoDescription: "What non-residents need to buy a home in Cape Town: how to bring money in, how much a bank may lend and the title deed note that protects your exit.",
    intro: "You can buy a home here without living here. The part that needs care is not the buying. It is making sure your money can leave again one day.",
    author: "priya",
    date: "2026-08-21",
    dateLabel: "21 August 2026",
    minutes: 4,
    photo: "journal-villa",
    alt: "White villa with pines and palms above a rocky coast",
    body: [
      { h: "Who may buy", p: ["Non-residents may own property in their own name, together with others or through a company. You do not need a residence permit to buy, and buying a home does not give you one. How long you may stay is a separate matter with its own rules."] },
      { h: "Bringing the money in", p: ["Send the funds from your bank abroad to the conveyancer's trust account through a South African bank. Keep the proof of that transfer for ever. It shows that foreign money paid for the home, and it is the document you will need on the day you sell."] },
      { h: "The note on the title deed", p: ["Ask for the title deed to be endorsed \"non-resident\" after registration. Your bank here arranges it. With that endorsement and the proof of payment, you can send the proceeds home when you sell, including any profit, after tax. Without them you may face months of letters."] },
      { h: "Borrowing here", p: ["Banks usually lend a non-resident up to half of the purchase price. Expect to show income, credit history and proof of the other half. Allow three to five weeks for an answer."] },
      { h: "When you sell", p: ["If the price is above R 2 000 000, the buyer must hold back part of it for SARS: 7.5% if you own the home in your own name, 10% for a company and 15% for a trust. It is an advance on your tax, not an extra one, and you can apply for a lower amount before the sale. Limits and rates can change, so check the current ones with SARS."] },
      { h: "What to sign, and where", p: ["Most documents can be signed at home in front of a notary and sent by courier. Some need an apostille, which is a stamp that makes them valid in another country. Your conveyancer will tell you which ones. Do not guess, because a wrong stamp costs two weeks."] },
    ],
    takeaway: "Two documents protect your exit: the proof that your money came in, and the note on the title deed.",
    next: { to: "/invest", label: "How we help buyers abroad" },
  },
  {
    slug: "how-to-read-a-title-deed",
    topic: "Buying",
    title: "How to read a title deed before you make an offer",
    seoTitle: "How to read a title deed before you buy a home",
    seoDescription: "Servitudes, building lines and old conditions: what to look for in a South African title deed before you offer on a home in Cape Town.",
    intro: "It is a few pages long and written for nobody in particular. Somewhere in it is the sentence that decides whether you can add a pool.",
    author: "zanele",
    date: "2026-07-10",
    dateLabel: "10 July 2026",
    minutes: 3,
    photo: "entrance-stone",
    alt: "Stone steps climbing to a timber door between dark walls",
    body: [
      { h: "Page one: who and what", p: ["Check that the seller's name matches the person who is signing, and that the erf number and size match what you were told. If the owner is a company or a trust, ask who has the authority to sign. If the couple is married in community of property, both must."] },
      { h: "The conditions", p: ["This is the part to read slowly. Many suburbs were laid out decades ago with rules that still apply. Common ones limit the plot to a single home, set a minimum distance to the street or forbid business use. The city's zoning may allow something that the title deed does not. You need both to say yes."] },
      { h: "Servitudes", p: ["A servitude gives someone else a right over part of the land. It may be a pipe, a path or a neighbour's driveway. Ask for the diagram and stand on the spot. If the line runs under the place where you want the pool, you want to know before the offer."] },
      { h: "Questions to ask", list: ["Are there approved plans for everything that is built here?", "Has any condition been removed, and is there proof?", "Does a servitude cross the garden, the parking or the view?", "Is there a height limit on the plot in front?"] },
      { h: "Sectional title is different", p: ["For an apartment, the title deed is only the start. Ask for the conduct rules, the latest budget, the size of the reserve fund and the minutes of the last two general meetings. The minutes tell you more about your future neighbours than any viewing will."] },
    ],
    takeaway: "Ask for the title deed before the second viewing. It costs very little and it changes the questions you ask.",
    next: { to: "/buy", label: "See homes for sale" },
  },
];

export const articleBySlug = (slug?: string) => articles.find((a) => a.slug === slug);
