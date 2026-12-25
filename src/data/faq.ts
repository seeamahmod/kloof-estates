export type Faq = { q: string; a: string };

/** The six questions on the home page. The first answer is the design's copy. */
export const homeFaq: Faq[] = [
  { q: "How much does it cost to sell a house in Cape Town?", a: "Agent commission in Cape Town is usually 5% to 7.5% plus VAT. Kloof charges a flat 4.5% plus VAT, paid only when transfer registers. Budget R 8 000 to R 15 000 for the compliance certificates every seller needs." },
  { q: "Can foreigners buy property in South Africa?", a: "Yes. Non-residents can own a house, an apartment or land in their own name. Banks here usually lend a non-resident up to half of the purchase price, so plan to bring in the rest. Ask for the title deed to be endorsed so that you can take your money out again later." },
  { q: "Who pays transfer duty when you buy a home?", a: "The buyer pays it to SARS, through the conveyancer, before the transfer can register. There is no duty on the first R 1 210 000. Above that it climbs in steps from 3% to 13%. If you buy a new home from a developer who is registered for VAT, you pay no transfer duty because VAT is already in the price." },
  { q: "How long does a property transfer take in Cape Town?", a: "Plan for eight to twelve weeks from a signed offer to registration at the Deeds Office. Bond approval, the municipal clearance certificate and missing compliance certificates cause most delays. We start on all three in the first week." },
  { q: "Which Cape Town suburbs hold their value best?", a: "Areas with little land left and steady demand tend to hold up best: Clifton, Bantry Bay and the established parts of Constantia. No suburb is a guarantee. Condition, access and the price you pay on day one matter more than the postcode." },
  { q: "Do you manage long-term rental properties?", a: "Yes, for leases of twelve months or longer from Clifton to Constantia. We find and vet the tenant, hold the inspections, look after repairs and send you a statement every month. We do not manage holiday lets." },
];

export const faqGroups: { id: string; title: string; items: Faq[] }[] = [
  { id: "common", title: "Asked most often", items: homeFaq },
  {
    id: "selling",
    title: "Selling",
    items: [
      { q: "What if my home does not sell?", a: "Then you owe us nothing. We carry the cost of the film, the photos and the styling. After twelve weeks we sit down together, look at the feedback and decide what to change, or whether to stop." },
      { q: "Do I have to sign a sole mandate?", a: "We ask for a sole mandate of twelve weeks, because we pay for the launch ourselves. You can end it with two weeks' written notice if you are not happy with the work." },
      { q: "Which certificates do I need before transfer?", a: "An electrical certificate and a City of Cape Town water installation certificate for almost every home. Add a gas certificate if you have a gas installation, and an electric fence certificate if you have one of those. A beetle certificate is common on the coast because buyers and banks ask for it." },
      { q: "Must I tell buyers about defects?", a: "Yes. A signed disclosure form must be attached to the mandate and to the offer to purchase. List what you know, including the things you have learned to live with. Problems that are on paper before the offer rarely become problems after it." },
    ],
  },
  {
    id: "buying",
    title: "Buying",
    items: [
      { q: "What does a buyer pay on top of the price?", a: "Transfer duty, the conveyancer's fee, a Deeds Office fee and, if you borrow, the cost of registering the bond. On most of our homes the total is between 9% and 13% of the price, and most of that is transfer duty." },
      { q: "How do off-market viewings work?", a: "Tell us your area, your range and the two things you will not compromise on. When a match comes in, registered buyers hear about it seven days before the public does." },
      { q: "Is an offer to purchase binding?", a: "Yes. Once both sides have signed, it is a contract. Any conditions, such as bond approval or a clean damp report, must be written into the offer with a date." },
    ],
  },
  {
    id: "renting",
    title: "Renting",
    items: [
      { q: "What do I need to apply for a rental?", a: "Proof of income, three months of bank statements, a reference from your last landlord and permission for a credit check. We ask for these in person or through a secure channel, never through a website form." },
      { q: "How much deposit will I pay?", a: "Usually two months' rent. It must be kept in an interest-bearing account, and the interest is yours when you leave." },
      { q: "Can I keep a dog?", a: "Often, yes. It depends on the owner and, in apartments, on the body corporate rules. Every rental on our list says what is allowed, so you do not have to ask in every viewing." },
    ],
  },
];
