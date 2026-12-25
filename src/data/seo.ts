import { areas } from "./areas";
import { faqGroups } from "./faq";
import { articles } from "./journal";
import { listings } from "./listings";

export const site = {
  name: "Kloof Estates",
  lang: "en-ZA",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_ZA",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique, 30 to 60 characters, main keyword first */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects. Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const context = "https://schema.org";

const faqLd = {
  "@context": context,
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const areaMeta: Record<string, [string, string]> = {
  "camps-bay": ["Camps Bay area guide: prices, wind, schools", "What it is like to live in Camps Bay: sample prices, the school run, the south-easter and traffic, street by street, from a specialist who lives there."],
  clifton: ["Clifton area guide: beaches, steps and prices", "Four sheltered beaches and very few front doors. Our Clifton guide covers prices, parking, wind and the steps between your car and your kitchen."],
  "bantry-bay-fresnaye": ["Bantry Bay and Fresnaye guide: calm sea views", "Out of the wind and close to the city. A guide to living in Bantry Bay and Fresnaye, with prices, schools, parking and the best streets to look at."],
  constantia: ["Constantia area guide: vineyards and big plots", "Old oaks, wine farms and plots measured in thousands of square metres. Read about prices, schools, winter rain and traffic in Constantia."],
  "hout-bay": ["Hout Bay area guide: harbour life and value", "A harbour town inside the city, with family homes for less than on the rest of the coast. Prices, wind, schools and the three roads out of Hout Bay."],
  "sea-point": ["Sea Point area guide: promenade and flats", "Life beside the promenade in Sea Point: what front-row apartments cost, where to park, which streets are quiet and how winter treats a sea-facing balcony."],
  llandudno: ["Llandudno area guide: beach, dark and quiet", "No shops, no streetlights and a beach at the bottom of every road. Our Llandudno guide covers prices, wind, the school and parking in the summer season."],
  bishopscourt: ["Bishopscourt area guide: gardens and schools", "Large gardens next door to Kirstenbosch. Read our Bishopscourt guide to plot sizes, school runs, winter rain and the quietest roads in the suburb."],
};

const listingMeta: Record<string, string> = {
  "terraced-glass-house-clifton": "5-bedroom glass house for sale in Clifton",
  "cape-dutch-farmhouse-constantia": "Cape Dutch farmhouse for sale in Constantia",
  "sunset-lounge-penthouse-bantry-bay": "4-bedroom penthouse for sale in Bantry Bay",
  "timber-family-home-hout-bay": "Timber family home for sale in Hout Bay",
  "clifftop-house-ocean-pool-clifton": "Clifftop house for sale in Clifton, 5 bed",
  "long-pool-villa-camps-bay": "Villa with long pool for sale in Camps Bay",
  "palm-court-house-camps-bay": "House with level lawn for sale, Camps Bay",
  "white-villa-fresnaye": "4-bedroom white villa for sale in Fresnaye",
  "concrete-pavilion-constantia": "Concrete house for sale in Constantia",
  "cantilever-house-hout-bay": "3-bedroom cedar house for sale in Hout Bay",
  "garden-apartment-camps-bay": "Garden apartment for sale in Camps Bay",
  "veranda-house-constantia": "Single-storey house for sale in Constantia",
  "curved-balcony-apartment-sea-point": "Sea-view apartment for sale in Sea Point",
  "white-gable-house-sea-point": "Restored 1930s house for sale in Sea Point",
  "boulder-house-llandudno": "Timber beach house for sale in Llandudno",
  "dark-cube-house-llandudno": "3-bedroom cube house for sale in Llandudno",
  "hovering-roof-house-bishopscourt": "5-bedroom house for sale in Bishopscourt",
  "low-house-under-oaks-bishopscourt": "1960s garden house for sale, Bishopscourt",
};

const clip = (text: string) => (text.length <= 158 ? text : `${text.slice(0, text.lastIndexOf(" ", 154)).replace(/[,.;]$/, "")}...`);

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [
  { path: "/", title: "Cape Town estate agency, Clifton to Constantia", description: "Kloof Estates sells and lets homes from Clifton to Constantia. A concept website with sample homes, area guides, honest valuations and local advice." },
  { path: "/buy", title: "Homes for sale in Cape Town", description: "Search sample homes for sale from Sea Point and Clifton to Llandudno, Hout Bay, Bishopscourt and Constantia by area, type, price range and bedrooms." },
  ...listings.map((l) => ({
    path: `/buy/${l.slug}`,
    title: listingMeta[l.slug],
    description: clip(`${l.summary} ${l.beds} bedrooms, ${l.baths} bathrooms, ${l.size} m². See running costs, photos and what to know before you view.`),
  })),
  { path: "/rent", title: "Long-term rentals in Cape Town", description: "Long-term homes to rent from Clifton to Constantia, with lease terms, dates and pet rules on every card. For owners: how our rental care works." },
  { path: "/new-developments", title: "New developments in Cape Town", description: "Three small developments in Fresnaye, Hout Bay and Sea Point, with prices, build stage and the awkward question to ask about each one." },
  { path: "/sell", title: "Sell your home in Cape Town", description: "Sell your Cape Town home for a flat 4.5% commission: valuation in 48 hours, film and styling at our cost, and a private launch to registered buyers." },
  { path: "/valuation", title: "Free home valuation in Cape Town", description: "Tell us about your home in three short steps and pick a time for a visit. See how a written price opinion works, with no cost and no obligation." },
  { path: "/areas", title: "Cape Town area guides, side by side", description: "Compare eight Cape Town areas, from Sea Point and Clifton to Hout Bay, Constantia and Bishopscourt, on price, selling time, wind and distance to the city." },
  ...areas.map((a) => ({
    path: `/areas/${a.slug}`,
    title: areaMeta[a.slug][0],
    description: areaMeta[a.slug][1],
  })),
  { path: "/invest", title: "Buy Cape Town property from abroad", description: "Buying a Cape Town home as a non-resident: bonds, exchange control, title deeds and a transfer duty calculator with the 2027 SARS rates." },
  { path: "/team", title: "Our 14 Cape Town area specialists", description: "Meet the fourteen people behind Kloof Estates, sorted by the area they live and work in, from Clifton and Camps Bay to Constantia and Hout Bay." },
  { path: "/stories", title: "Client stories from Cape Town", description: "Twelve short stories from people who sold, bought or rented with Kloof Estates, with the days, the offers and the wind. Sample stories for a concept." },
  { path: "/journal", title: "Cape Town property journal", description: "Practical articles on selling, buying and living in Cape Town: transfer duty, compliance certificates, title deeds and where the wind blows." },
  ...articles.map((a) => ({
    path: `/journal/${a.slug}`,
    title: a.seoTitle,
    description: a.seoDescription,
    jsonLd: [
      {
        "@context": context,
        "@type": "Article",
        headline: a.title,
        description: a.seoDescription,
        inLanguage: "en-ZA",
        articleSection: a.topic,
        datePublished: a.date,
        author: { "@type": "Organization", name: "Kloof Estates" },
        publisher: { "@type": "Organization", name: "Kloof Estates" },
      },
    ],
  })),
  { path: "/faq", title: "Cape Town property questions answered", description: "Clear answers on commission, transfer duty, certificates, foreign buyers, deposits and pets, for people who sell, buy or rent a home in Cape Town.", jsonLd: [faqLd] },
  { path: "/contact", title: "Contact a Cape Town specialist", description: "Ask a Kloof Estates area specialist about selling, buying or renting in Cape Town. See who answers for your area and how a first call goes." },
  { path: "/privacy", title: "Privacy notice for this website", description: "This concept website sets no cookies, loads no trackers and sends none of the details you type into its forms. Read how it works and why." },
  { path: "/terms", title: "Terms of use of this website", description: "Kloof Estates is a concept, not a real agency. The homes are invented, the figures are samples, and nothing on this website is property advice." },
  { path: "/paia", title: "PAIA manual, explained as a concept", description: "What a PAIA manual is, what an estate agency's manual would contain, and why this concept website has no records and cannot take a request." },
];

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
