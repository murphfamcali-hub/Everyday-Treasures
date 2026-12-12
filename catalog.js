const TAG = "everydayt0f9a-20";
const CATEGORIES = [
  ["Kids & Toys", "🧸"],
  ["Family Gifts", "🎁"],
  ["Automotive & Tools", "🔧"],
  ["Electronics", "🎧"],
  ["Home & Kitchen", "🏡"],
  ["Pet Supplies", "🐾"],
];
const TIPS = {
  "Kids & Toys":
    "Check age guidance, small parts, and whether batteries or extra accessories are needed.",
  "Family Gifts":
    "Check recipient interests, return policies, and product size before gifting.",
  "Automotive & Tools":
    "Verify vehicle compatibility, tool sizing, and safety instructions before purchasing.",
  Electronics:
    "Check ports, power ratings, device compatibility, and warranty terms.",
  "Home & Kitchen":
    "Compare dimensions, cleaning requirements, and kitchen space.",
  "Pet Supplies":
    "Choose sizes appropriate for your pet and supervise play when needed.",
};
const items = [
  {
    name: "LEGO Classic Creative Suitcase",
    category: "Kids & Toys",
    description: "Portable creative building kit",
  },
  {
    name: "Pokémon Battle Academy",
    category: "Kids & Toys",
    description: "Trading card game starter set",
  },
  {
    name: "Squishmallows plush toys",
    category: "Kids & Toys",
    description: "Soft collectible plush gifts",
  },
  {
    name: "Magna-Tiles magnetic tiles",
    category: "Kids & Toys",
    description: "Open-ended magnetic building play",
  },
  {
    name: "Crayola Inspiration Art Case",
    category: "Kids & Toys",
    description: "Art supplies for creative projects",
  },
  {
    name: "Hot Wheels track sets",
    category: "Kids & Toys",
    description: "Toy car racing and building",
  },
  {
    name: "Melissa & Doug wooden puzzles",
    category: "Kids & Toys",
    description: "Hands-on learning activities",
  },
  {
    name: "Play-Doh modeling sets",
    category: "Kids & Toys",
    description: "Creative modeling activities",
  },
  {
    name: "National Geographic science kits",
    category: "Kids & Toys",
    description: "Hands-on science exploration",
  },
  {
    name: "LEGO Technic cars",
    category: "Kids & Toys",
    description: "Mechanical building projects",
  },
  {
    name: "Ticket to Ride board game",
    category: "Family Gifts",
    description: "Strategy game for family game nights",
  },
  {
    name: "UNO card game",
    category: "Family Gifts",
    description: "Easy-to-learn family card game",
  },
  {
    name: "Instax Mini instant camera",
    category: "Family Gifts",
    description: "Instant photo gift idea",
  },
  {
    name: "JBL Clip portable speaker",
    category: "Family Gifts",
    description: "Portable music for trips",
  },
  {
    name: "YETI Rambler tumbler",
    category: "Family Gifts",
    description: "Reusable drinkware gift idea",
  },
  {
    name: "Burt’s Bees gift set",
    category: "Family Gifts",
    description: "Everyday personal care gifting",
  },
  {
    name: "Adult coloring books",
    category: "Family Gifts",
    description: "Relaxing creative activity",
  },
  {
    name: "Jigsaw puzzles 1000 piece",
    category: "Family Gifts",
    description: "Cozy family activity",
  },
  {
    name: "TEKTON 3/8-inch socket set",
    category: "Automotive & Tools",
    description: "Essential sockets for garage projects",
  },
  {
    name: "AstroAI portable tire inflator",
    category: "Automotive & Tools",
    description: "Tire maintenance accessory",
  },
  {
    name: "NOCO Boost jump starter",
    category: "Automotive & Tools",
    description: "Portable emergency jump starting",
  },
  {
    name: "Chemical Guys car wash kit",
    category: "Automotive & Tools",
    description: "Exterior cleaning supplies",
  },
  {
    name: "Meguiar’s Ultimate Compound",
    category: "Automotive & Tools",
    description: "Paint correction product",
  },
  {
    name: "OBD2 diagnostic scanner",
    category: "Automotive & Tools",
    description: "Check engine diagnostics",
  },
  {
    name: "Digital torque wrench",
    category: "Automotive & Tools",
    description: "Accurate fastener tightening",
  },
  {
    name: "Magnetic parts tray",
    category: "Automotive & Tools",
    description: "Keep bolts and washers together",
  },
  {
    name: "LED rechargeable work light",
    category: "Automotive & Tools",
    description: "Lighting for engine bay repairs",
  },
  {
    name: "Microfiber detailing towels",
    category: "Automotive & Tools",
    description: "Gentle cleaning and drying",
  },
  {
    name: "Anker Nano USB-C charger",
    category: "Electronics",
    description: "Compact USB-C power adapter",
  },
  {
    name: "Anker power bank",
    category: "Electronics",
    description: "Portable charging on the go",
  },
  {
    name: "Logitech wireless mouse",
    category: "Electronics",
    description: "Everyday computer accessory",
  },
  {
    name: "JBL Tune wireless headphones",
    category: "Electronics",
    description: "Wireless listening option",
  },
  {
    name: "Amazon Fire TV Stick",
    category: "Electronics",
    description: "Streaming media device",
  },
  {
    name: "TP-Link smart plugs",
    category: "Electronics",
    description: "App-controlled household outlets",
  },
  {
    name: "USB-C charging cables",
    category: "Electronics",
    description: "Replacement charging essentials",
  },
  {
    name: "Bluetooth item tracker",
    category: "Electronics",
    description: "Keep track of everyday items",
  },
  {
    name: "OXO POP storage containers",
    category: "Home & Kitchen",
    description: "Pantry organization essentials",
  },
  {
    name: "Instant Pot Duo multicooker",
    category: "Home & Kitchen",
    description: "Flexible countertop cooking",
  },
  {
    name: "Lodge cast iron skillet",
    category: "Home & Kitchen",
    description: "Classic stovetop cookware",
  },
  {
    name: "Brita water filter pitcher",
    category: "Home & Kitchen",
    description: "Filtered water at home",
  },
  {
    name: "Rubbermaid food containers",
    category: "Home & Kitchen",
    description: "Meal prep and leftovers",
  },
  {
    name: "Bissell Little Green cleaner",
    category: "Home & Kitchen",
    description: "Portable spot-cleaning machine",
  },
  {
    name: "Under-sink organizers",
    category: "Home & Kitchen",
    description: "Storage for compact spaces",
  },
  {
    name: "LED motion sensor lights",
    category: "Home & Kitchen",
    description: "Convenient cabinet lighting",
  },
  {
    name: "KONG Classic dog toy",
    category: "Pet Supplies",
    description: "Fillable enrichment toy",
  },
  {
    name: "Chuckit! Ultra Ball",
    category: "Pet Supplies",
    description: "Fetch toy for dogs",
  },
  {
    name: "PetSafe water fountain",
    category: "Pet Supplies",
    description: "Pet drinking fountain",
  },
  {
    name: "FURminator deshedding tool",
    category: "Pet Supplies",
    description: "Coat grooming accessory",
  },
  {
    name: "Cat tunnel toy",
    category: "Pet Supplies",
    description: "Indoor cat playtime",
  },
  {
    name: "Aquarium water test kit",
    category: "Pet Supplies",
    description: "Freshwater tank monitoring",
  },
  {
    name: "Aquarium sponge filter",
    category: "Pet Supplies",
    description: "Gentle aquarium filtration",
  },
  {
    name: "Automatic pet feeder",
    category: "Pet Supplies",
    description: "Scheduled pet meals",
  },
];
items.forEach((p) => (p.tip = TIPS[p.category]));
const enc = (s) => encodeURIComponent(s);
const link = (p) =>
  "https://www.amazon.com/s?k=" + enc(p.name) + "&tag=" + enc(TAG);
