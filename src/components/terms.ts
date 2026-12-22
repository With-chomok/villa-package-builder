// @ts-nocheck
// terms.ts: wording shown before payment. Edit text here only.
// Change TERMS_VERSION whenever the wording changes, so each booking records which version the guest accepted.

export const TERMS_VERSION = "2026-12-villa-v2"; // Villa Paradise: confirmed booking, deposit, no service fee

export const TERMS_TITLE = "Before You Pay: Deposit & Balance";

export const TERMS_INTRO =
  "Your booking is confirmed for the dates and bedroom option you selected. You pay a 50% deposit now, and the remaining balance is due 30 days before arrival.";

export const TERMS = [
  {
    title: "How your total is calculated",
    body: [
      "Your total is based on your selected bedroom option, travel dates, group size, and any package or services you selected. There is no additional planning or service fee.",
    ],
  },
  {
    title: "Your bedroom option",
    body: [
      "Choose 6, 10, or 14 bedrooms at Villa Paradise. The entire property stays exclusively yours, and unused bedrooms remain locked.",
    ],
  },
  {
    title: "How your deposit is applied",
    body: [
      "Your deposit is applied in full toward your booking total. The remaining balance is due 30 days before arrival.",
      "For trips booked within 30 days of arrival, the payment required will be stated before you complete your booking.",
    ],
  },
];

// The checkbox the guest must tick before paying.
export const ACK_TEXT =
  "I understand that I am paying a 50% deposit to confirm my booking, my deposit will be applied in full to my booking total, and the remaining balance is due 30 days before arrival.";

// Villa rating system (exact wording from the client).
export const RATING_LEGEND = [
  { name: "Location", levels: [
    "Average location; not within walking distance of the main area and without a notable view.",
    "A good view or somewhat close to town.",
    "A great view, beachfront or beach-view location, and possibly within walking distance of the main strip or area.",
  ] },
  { name: "Luxury", levels: [
    "Comfortable, standard accommodations with basic finishes and amenities.",
    "Well-maintained, with upgraded finishes or furnishings and good amenities.",
    "An upscale feel, with high-end finishes, premium furnishings, or standout amenities.",
  ] },
  { name: "Value", levels: [
    "A fair option, but not especially strong for the price compared with other villas in its tier.",
    "Good, competitive value for the space, condition, location, and amenities.",
    "An especially strong deal for the price, offering notably more space, quality, location, or amenities for the cost.",
  ] },
];