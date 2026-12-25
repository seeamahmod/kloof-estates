export const phone = "+27 21 434 0190";

export const mainNav = [
  { to: "/buy", label: "Buy" },
  { to: "/sell", label: "Sell" },
  { to: "/rent", label: "Rent" },
  { to: "/new-developments", label: "New developments" },
  { to: "/areas", label: "Area guides" },
  { to: "/journal", label: "Journal" },
];

/** Pages outside the main menu: listed in the phone menu and in the last footer row. */
export const moreNav = [
  { to: "/team", label: "Team" },
  { to: "/stories", label: "Client stories" },
  { to: "/invest", label: "Buying from abroad" },
  { to: "/faq", label: "Questions" },
  { to: "/contact", label: "Contact" },
];

export const footerColumns = [
  {
    title: "Explore",
    links: [
      { to: "/buy", label: "Homes for sale" },
      { to: "/rent", label: "Rentals" },
      { to: "/new-developments", label: "New developments" },
      { to: "/sell", label: "Sell with Kloof" },
      { to: "/journal", label: "Journal" },
    ],
  },
  {
    title: "Areas",
    links: [
      { to: "/areas/clifton", label: "Clifton" },
      { to: "/areas/camps-bay", label: "Camps Bay" },
      { to: "/areas/bantry-bay-fresnaye", label: "Bantry Bay" },
      { to: "/areas/constantia", label: "Constantia" },
      { to: "/areas/hout-bay", label: "Hout Bay" },
    ],
  },
  {
    title: "Contact",
    links: [
      { to: "/contact#office", label: "38 Kloof Street, Gardens" },
      { to: "/contact#office", label: "Cape Town 8001" },
      { to: "/contact#email", label: "hello@kloofestates.co.za" },
      { to: "/contact#phone", label: phone },
      { to: "/contact#office", label: "Mon to Sat, 8 am to 6 pm" },
    ],
  },
];

export const legalNav = [
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/paia", label: "PAIA manual" },
];
