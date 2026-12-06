export const business = {
  name: "Viva Party Co.",
  phoneDisplay: "817-454-2860",
  phoneHref: "8174542860",
  serviceArea: "Dallas–Fort Worth, Texas",
  price: null as string | null,
  email: "hello@vivapartyco.com",
};

export const nav = [
  ["Home", "/"], ["Our Rentals", "/#rentals"], ["Packages", "/#packages"],
  ["Gallery", "/#gallery"], ["About Viva", "/#commitment"], ["Get a Quote", "/#availability"],
] as const;

// Inquiry categories. Displaying a category does not promise available inventory.
export const rentalCategories = [
  { id: "bounce-houses", name: "Bounce Houses", art: "castle", color: "mint", description: "Big smiles start with a little bounce. Tell us the ages, space and party date you have in mind." },
  { id: "slides-combos", name: "Slides & Combos", art: "slide", color: "peach", description: "A little climbing, a little sliding, a whole lot of fun. Ask about options for your celebration." },
  { id: "waterslides-pools", name: "Waterslides & Pools", art: "water", color: "blue", description: "Make a splash. Share your space, water access and event details so we can discuss a suitable setup." },
  { id: "obstacle-courses", name: "Obstacle Courses", art: "obstacle", color: "lilac", description: "Bring on the friendly competition. Tell us about your group and the space available at your event." },
  { id: "tents", name: "Tents", art: "tent", color: "peach", description: "Make room to gather. We’ll talk through your guest count, location and the setup you’re planning." },
  { id: "tables-chairs", name: "Tables & Chairs", art: "seating", color: "mint", description: "A seat for every guest and a place to come together. Let us know your preferred quantities." },
  { id: "yard-games", name: "Yard Games", art: "yard", color: "yellow", description: "Easygoing backyard fun for your favorite people. Ask about games to add to your celebration." },
  { id: "party-favorites", name: "Party Favorites", art: "drinks", color: "lilac", description: "Frozen drinks and carnival-inspired extras. Tell us what would make your party feel complete." },
  { id: "inflatable-games", name: "Inflatable Games", art: "game", color: "blue", description: "Get everyone in on the fun. Share your group size and the kind of games you’re looking for." },
  { id: "equipment", name: "Equipment", art: "equipment", color: "yellow", description: "The practical pieces behind a great party. Tell us what your venue and setup need." },
] as const;
export type RentalCategoryId = typeof rentalCategories[number]["id"];
export type CustomerReview = { name: string; quote: string; event?: string };
// Add only real customer comments supplied or approved by Viva.
export const customerReviews: CustomerReview[] = [];

// Starting points for inquiries, not fixed inventory or reservable bundles.
// Add confirmed contents and pricing here when the business finalizes them.
export const partyPackages = [
  { id: "tables-chairs", name: "Tables & Chairs", art: "seating", tagline: "Make room for everyone", description: "A place to gather, a seat for every guest. Start with the essentials for your celebration.", highlights: ["Table and chair rental inquiries", "Quantities to suit your guest list", "Delivery options discussed with Viva"] },
  { id: "frozen-drinks", name: "Frozen Drink Party", art: "drinks", tagline: "A little sip of celebration", description: "Bring the cool to your next get-together with a frozen drink machine at the center of the fun.", highlights: ["Frozen drink machine rental", "Alcohol-free drink options", "Setup coordinated for your event"] },
  { id: "custom-party", name: "Build Your Own Party", art: "custom", tagline: "Mix, match, make it yours", description: "Tables, chairs, frozen drinks—or a little of everything. Tell us what your kind of party looks like.", highlights: ["Choose the rentals you need", "Tell us your quantities and ideas", "A personal quote from Viva"] },
] as const;

export type PartyPackageId = typeof partyPackages[number]["id"];

export const events = ["Birthdays", "Weddings", "Graduations", "Backyard Parties", "Corporate Events", "Quinceañeras", "Family Celebrations"];
export const drinks = ["Margaritas", "Daiquiris", "Piña coladas", "Frozen lemonade", "Fruit drinks", "Zero-proof slush drinks"];

export const faq = [
  ["Can I choose a party package?", "Yes. Start with Tables & Chairs, Frozen Drink Party, or Build Your Own Party. Tell us your date, guest count and preferred quantities. Viva will confirm the available items, final package contents and price personally."],
  ["How does the rental process work?", "Tell us your date and event details. We’ll confirm availability, coordinate delivery and setup if selected, then arrange pickup according to your rental agreement."],
  ["Do you deliver?", "Delivery and setup options are available. Pricing and availability may vary by event location, so include your city and ZIP code with your request."],
  ["What areas do you serve?", "Viva Party Co. serves the Dallas–Fort Worth area. Ask about your event city and we’ll confirm service availability."],
  ["Can the machine be used for non-alcoholic drinks?", "Absolutely. Frozen lemonade, fruit drinks and non-alcoholic slush drinks are all great options."],
  ["How early should I reserve?", "Send your date when you know it. Viva is preparing to launch, so we’ll discuss your plans and confirm whether we can accommodate your event."],
  ["What happens if my date is already booked?", "We’ll let you know so you can make alternate plans. Choosing a package or sending a request does not reserve equipment until Viva confirms it."],
  ["How much space does the machine need?", "Exact power, surface and clearance requirements will be confirmed before your event based on the machine setup."],
  ["Does Viva Party Co. provide alcohol?", "No. Viva Party Co. rents the frozen drink equipment. Customers are responsible for beverages and any alcohol, subject to applicable laws and venue rules."],
] as const;
