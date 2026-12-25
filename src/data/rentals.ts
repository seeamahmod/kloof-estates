import type { Shot } from "./listings";

export type Rental = { id: string; place: string; title: string; beds: number; baths: number; size: number; rent: number; from: string; terms: string; pets: string; photo: Shot };

export const rentals: Rental[] = [
  { id: "balcony-apartment-clifton", place: "CLIFTON", title: "Balcony apartment over Fourth Beach", beds: 2, baths: 2, size: 118, rent: 68_000, from: "1 February 2027", terms: "12 months, furnished", pets: "No pets", photo: { name: "rent-balcony", alt: "Bedroom with tall doors open to a balcony and the sea" } },
  { id: "glass-kitchen-bantry-bay", place: "BANTRY BAY", title: "Apartment with a glass-walled kitchen", beds: 3, baths: 3, size: 205, rent: 92_000, from: "15 January 2027", terms: "12 or 24 months, unfurnished", pets: "Cats only", photo: { name: "rent-kitchen", alt: "Sculpted white kitchen island beside a wall of glass" } },
  { id: "tan-lounge-camps-bay", place: "CAMPS BAY", title: "Sunny duplex near the primary school", beds: 3, baths: 2, size: 160, rent: 54_000, from: "1 March 2027", terms: "12 months, unfurnished", pets: "Small dog welcome", photo: { name: "rent-lounge", alt: "Sunny lounge with tan leather chairs and a round lamp" } },
  { id: "tall-window-house-constantia", place: "CONSTANTIA", title: "Garden house with tall windows", beds: 4, baths: 4, size: 390, rent: 85_000, from: "Now", terms: "24 months, unfurnished", pets: "Dogs welcome", photo: { name: "rent-garden", alt: "Double-height living room with a curved sofa and garden view" } },
  { id: "brick-town-house-bishopscourt", place: "BISHOPSCOURT", title: "New town house on a quiet lane", beds: 3, baths: 3, size: 240, rent: 58_000, from: "1 February 2027", terms: "12 months, unfurnished", pets: "Ask us", photo: { name: "rent-townhouse", alt: "Square modern town house with a glass front" } },
  { id: "beach-path-house-llandudno", place: "LLANDUDNO", title: "Beach-path house among the rocks", beds: 3, baths: 2, size: 210, rent: 76_000, from: "1 April 2027", terms: "12 months, part furnished", pets: "Dogs welcome", photo: { name: "rent-beach", alt: "Low timber and concrete house beside a sandy path" } },
];
