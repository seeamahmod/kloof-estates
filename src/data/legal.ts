import type { Block } from "./journal";

export type LegalPage = { path: string; title: string; lead: string; updated: string; blocks: (Block & { h: string })[] };

export const legalPages: LegalPage[] = [
  {
    path: "/privacy",
    title: "Privacy notice",
    lead: "The short version: this website collects nothing from you. It has no trackers, sets no cookies and has no forms that send anything.",
    updated: "25 December 2026",
    blocks: [
      { h: "Who is behind this website", p: ["Kloof Estates is a concept brand. The website was designed and developed by ZynexLab to show how an estate agency could present itself. There is no agency behind it that handles your details."] },
      { h: "What happens to the forms", p: ["You can fill in the viewing, valuation, rental, newsletter and contact forms to see how they work. The check runs in your own browser. When you press the button, the answer appears on the page and what you typed is forgotten as soon as you leave. It is not sent, stored or shared."] },
      { h: "Cookies and tracking", p: ["There are none. The website loads no third-party scripts, fonts, maps or adverts. Your search choices on the page with homes for sale are kept in the web address, so that you can share the link or go back to it."] },
      { h: "Server logs", p: ["The company that hosts the website may keep standard technical logs, such as an IP address and the time of a visit, to keep the service safe. We do not use them to identify anyone."] },
      { h: "How a real agency would do it", p: ["A working agency in South Africa would follow the Protection of Personal Information Act (POPIA). That means collecting only what is needed, saying why, keeping it safe and deleting it on time. It would also name an information officer you could write to."] },
    ],
  },
  {
    path: "/terms",
    title: "Terms of use",
    lead: "You are welcome to look around, click everything and borrow ideas. Please do not try to buy a house here.",
    updated: "25 December 2026",
    blocks: [
      { h: "This is a concept website", p: ["Kloof Estates is not a real estate agency. The company details, registration text, phone number and email address are part of the design. They do not belong to a working business, so please do not use them to reach anyone."] },
      { h: "The homes are not for sale", p: ["Every home, rental and development on this website is invented. The photos do not show properties that are on the market. Prices, median figures, selling times, running costs and client stories are sample content, not market data."] },
      { h: "Information is not advice", p: ["The journal, the questions and the transfer duty calculator use public rules that were checked in December 2026. Rules change. Before you buy, sell or sign, speak to a registered property practitioner, a conveyancer or a tax adviser."] },
      { h: "The code and the photos", p: ["The source code is published under the MIT licence. The photos come from the original design and from Lummi, and their own licence terms apply."] },
      { h: "Links", p: ["Where we link to a public body, such as SARS, the link opens in a new tab. We do not control those websites."] },
    ],
  },
  {
    path: "/paia",
    title: "PAIA manual",
    lead: "Private bodies in South Africa publish a manual that explains how to ask for their records. Kloof Estates is a concept, so this page shows what such a manual would contain and does not replace a real one.",
    updated: "25 December 2026",
    blocks: [
      { h: "What PAIA is", p: ["The Promotion of Access to Information Act 2 of 2000 gives people the right to ask for records held by the state, and by private bodies when they need the record to protect a right. Section 51 describes the manual a private body has to publish."] },
      { h: "Status of this page", p: ["This is concept content. No company stands behind it, no records are held and no request can be made here. That is why you will not find an information officer, an address for requests or a request form on this page."] },
      { h: "What a real agency's manual lists", list: ["The name and contact details of the information officer", "The records that are available without a request, such as brochures and fee tables", "The records held under other laws, for example mandate agreements, trust account records and lease files", "The reasons for processing personal information, and who receives it", "How to make a request, what it costs and how long an answer may take"] },
      { h: "Typical records in an estate agency", p: ["Mandates and disclosure forms, offers to purchase, lease agreements, inspection reports, identity checks under the Financial Intelligence Centre Act, trust account statements and staff records. Most are confidential and would only be released to the person they concern."] },
      { h: "Where to find the official guide", p: ["The Information Regulator publishes the guide on how to use PAIA, along with the forms, in all official languages. Its website is inforegulator.org.za."] },
    ],
  },
];
