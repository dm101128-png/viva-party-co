export const business = {
  name: "Viva Party Co.",
  phoneDisplay: "817-454-2860",
  phoneHref: "8174542860",
  serviceArea: "Dallas–Fort Worth, Texas",
  price: null as string | null,
  email: "hello@vivapartyco.com",
};

export const nav = [
  ["Home", "/"], ["Frozen Drink Machine", "/#machine"], ["Gallery", "/#gallery"],
  ["How It Works", "/#how-it-works"], ["FAQ", "/#faq"], ["Check Availability", "/#availability"],
] as const;

export const events = ["Birthdays", "Weddings", "Graduations", "Backyard Parties", "Corporate Events", "Quinceañeras", "Family Celebrations"];
export const drinks = ["Margaritas", "Daiquiris", "Piña coladas", "Frozen lemonade", "Fruit drinks", "Zero-proof slush drinks"];

export const faq = [
  ["How does the rental process work?", "Tell us your date and event details. We’ll confirm availability, coordinate delivery and setup if selected, then arrange pickup according to your rental agreement."],
  ["Do you deliver?", "Delivery and setup options are available. Pricing and availability may vary by event location, so include your city and ZIP code with your request."],
  ["What areas do you serve?", "Viva Party Co. serves the Dallas–Fort Worth area. Ask about your event city and we’ll confirm service availability."],
  ["Can the machine be used for non-alcoholic drinks?", "Absolutely. Frozen lemonade, fruit drinks and non-alcoholic slush drinks are all great options."],
  ["How early should I reserve?", "Popular weekends can book quickly. Send your date as soon as you know it, and we’ll confirm availability."],
  ["What happens if my date is already booked?", "We’ll let you know promptly so you can make alternate plans. Sending your request does not reserve the machine until Viva confirms it."],
  ["How much space does the machine need?", "Exact power, surface and clearance requirements will be confirmed before your event based on the machine setup."],
  ["Does Viva Party Co. provide alcohol?", "No. Viva Party Co. rents the frozen drink equipment. Customers are responsible for beverages and any alcohol, subject to applicable laws and venue rules."],
] as const;
