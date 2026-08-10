// ---------------------------------------------------------------------------
// Single source of truth for site content. Edit products/nav/categories here
// — no content lives inside component files.
// ---------------------------------------------------------------------------

export const siteConfig = {
  name: "Kathghor",
  phone: "+880 1736-370034",
  whatsapp: "https://wa.me/8801736370034",
  email: "info@kathghor.com",
  address: "House 14, Road 9, Sector 7, Uttara, Dhaka-1230",
  hours: "Uttara, Dhaka — Open Daily 11am–8pm",
};

export type NavColumn = {
  heading: string;
  links: { label: string; href: string }[];
};

export type MegaNavItem = {
  label: string;
  href: string;
  columns?: NavColumn[];
};

export const megaNav: MegaNavItem[] = [
  {
    label: "Home Furniture",
    href: "/shop",
    columns: [
      {
        heading: "Table",
        links: [
          { label: "Dining Table", href: "/category/dining-table" },
          { label: "Study Table", href: "/category/study-table" },
          { label: "Center Table", href: "/category/center-table" },
          { label: "Dressing Table", href: "/category/dressing-table" },
        ],
      },
      {
        heading: "Seating",
        links: [
          { label: "Sofa", href: "/category/sofa" },
          { label: "Dining Chair", href: "/category/dining-chair" },
          { label: "Indoor Chair", href: "/category/indoor-chair" },
        ],
      },
      {
        heading: "Bed & Storage",
        links: [
          { label: "Wooden Bed", href: "/category/wooden-bed" },
          { label: "Wardrobe", href: "/category/wardrobe" },
          { label: "Bookshelf", href: "/category/bookshelf" },
        ],
      },
    ],
  },
  {
    label: "Office Furniture",
    href: "/shop",
    columns: [
      {
        heading: "Desk & Table",
        links: [
          { label: "Boss Table", href: "/category/boss-table" },
          { label: "Workstation", href: "/category/workstation" },
          { label: "Conference Table", href: "/category/conference-table" },
        ],
      },
      {
        heading: "Seating",
        links: [
          { label: "Office Chair", href: "/category/office-chair" },
          { label: "Executive Chair", href: "/category/executive-chair" },
          { label: "Visitor Chair", href: "/category/visitor-chair" },
        ],
      },
    ],
  },
  { label: "All Furniture", href: "/shop" },
  { label: "Accessories", href: "/category/accessories" },
  { label: "Photo Gallery", href: "/gallery" },
];

export const mobileNavLinks = [
  { label: "Home Furniture", href: "/shop" },
  { label: "Office Furniture", href: "/shop" },
  { label: "All Furniture", href: "/shop" },
  { label: "Accessories", href: "/category/accessories" },
  { label: "Photo Gallery", href: "/gallery" },
  { label: "Contact Us", href: "#contact" },
];

export const categoryPages: { slug: string; title: string; parent: string }[] = [
  { slug: "dining-table", title: "Dining Table", parent: "Home Furniture" },
  { slug: "study-table", title: "Study Table", parent: "Home Furniture" },
  { slug: "center-table", title: "Center Table", parent: "Home Furniture" },
  { slug: "dressing-table", title: "Dressing Table", parent: "Home Furniture" },
  { slug: "sofa", title: "Sofa", parent: "Home Furniture" },
  { slug: "dining-chair", title: "Dining Chair", parent: "Home Furniture" },
  { slug: "indoor-chair", title: "Indoor Chair", parent: "Home Furniture" },
  { slug: "wooden-bed", title: "Wooden Bed", parent: "Home Furniture" },
  { slug: "wardrobe", title: "Wardrobe", parent: "Home Furniture" },
  { slug: "bookshelf", title: "Bookshelf", parent: "Home Furniture" },
  { slug: "boss-table", title: "Boss Table", parent: "Office Furniture" },
  { slug: "workstation", title: "Workstation", parent: "Office Furniture" },
  { slug: "conference-table", title: "Conference Table", parent: "Office Furniture" },
  { slug: "office-chair", title: "Office Chair", parent: "Office Furniture" },
  { slug: "executive-chair", title: "Executive Chair", parent: "Office Furniture" },
  { slug: "visitor-chair", title: "Visitor Chair", parent: "Office Furniture" },
  { slug: "accessories", title: "Accessories", parent: "Shop" },
];

import { Truck, ShieldCheck, TreePine, MessageCircle } from "lucide-react";

export const trustItems = [
  {
    icon: Truck,
    title: "Free Delivery",
    subtitle: "Anywhere in Dhaka",
  },
  {
    icon: ShieldCheck,
    title: "3 Years of Warranty",
    subtitle: "On every frame",
  },
  {
    icon: TreePine,
    title: "100% Solid Wood",
    subtitle: "No particle board",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Support",
    subtitle: "Real replies, fast",
  },
];
export type Category = {
  label: string;
  image: string;
};

export const categories: Category[] = [
  {
    label: "Living Room",
    image:
      "https://images.unsplash.com/photo-1755288556391-c4911fa13627?auto=format&fit=crop&w=400&q=80",
  },
  {
    label: "Dining",
    image:
      "https://images.unsplash.com/photo-1758977403403-c51ef509e788?auto=format&fit=crop&w=400&q=80",
  },
  {
    label: "Bedroom",
    image:
      "https://images.unsplash.com/photo-1758072328635-586f3c121af2?auto=format&fit=crop&w=400&q=80",
  },
  {
    label: "Office",
    image:
      "https://images.unsplash.com/photo-1755436612984-cb18dd2efbf6?auto=format&fit=crop&w=400&q=80",
  },
];

export type Specification = { label: string; value: string };

export type Product = {
  sku: string;
  name: string;
  productType: string; // e.g. "Computer Table", "Dining Set"
  image: string;
  price: number | null; // null => "Quote on visit"
  wasPrice?: number;
  badge?: { label: string; variant: "sale" | "new" };
  ctaLabel?: string;
  colors?: string[]; // variant labels, display only for now
  application?: string[]; // tag chips, e.g. ["Study Table", "PC Desk", "Gaming Desk"]
  description?: string;
  keyFeatures?: string[];
  specifications?: Specification[];
  shippingTime?: string;
  // legacy quick-summary fields, still used as a fallback if specifications is absent
  material?: string;
  dimensions?: string;
};

export const products: Product[] = [
  {
    sku: "KG-SF102",
    name: "Bindu — Oak Lounge Chair",
    productType: "Lounge Chair",
    image:
      "https://images.unsplash.com/photo-1755288556391-c4911fa13627?auto=format&fit=crop&w=800&q=80",
    price: 14200,
    wasPrice: 16700,
    badge: { label: "-15%", variant: "sale" },
    colors: ["Natural Oak", "Walnut"],
    application: ["Living Room", "Reading Corner", "Bedroom Accent"],
    description:
      "A low, wide lounge chair built around a solid oak frame, with a gently curved backrest shaped for long afternoons. Every joint is doweled and glued rather than stapled, so the frame stays tight for years of daily use. Comes fully assembled.",
    keyFeatures: [
      "Solid oak frame — doweled joints, no particle board anywhere in the structure",
      "Curved backrest profile designed for extended lounging without back fatigue",
      "High-density foam seat cushion wrapped in a cotton-blend cover",
      "Rubber-tipped feet protect flooring and add stability on tile or wood",
    ],
    specifications: [
      { label: "Dimensions", value: "72cm W × 78cm D × 74cm H" },
      { label: "Seat Height", value: "42cm" },
      { label: "Frame Material", value: "Solid oak, hand-finished" },
      { label: "Upholstery", value: "Cotton-blend fabric, foam-filled cushion" },
      { label: "Assembly", value: "Fully assembled on delivery" },
      { label: "Weight Capacity", value: "Up to 120kg" },
    ],
    shippingTime: "Standard delivery: 3 to 7 working days within Dhaka.",
  },
  {
    sku: "KG-DN514",
    name: "Sarina — 6-Seater Dining Set",
    productType: "Dining Set",
    image:
      "https://images.unsplash.com/photo-1758977403403-c51ef509e788?auto=format&fit=crop&w=800&q=80",
    price: 68500,
    badge: { label: "New", variant: "new" },
    colors: ["Mahogany Natural", "Espresso"],
    application: ["Dining Room", "Family Gatherings", "Everyday Use"],
    description:
      "A 6-seater dining set with a rectangular solid-wood table and matching upholstered chairs — built for daily use, not just photos. The tabletop is finished with a scratch-resistant lacquer that shrugs off spills and hot plates.",
    keyFeatures: [
      "Solid mahogany table top, resistant to warping in humid weather",
      "Foam-cushioned chair seats upholstered in stain-resistant fabric",
      "Scratch- and heat-resistant lacquer finish on the tabletop",
      "Chair frames cross-braced underneath for long-term stability",
    ],
    specifications: [
      { label: "Table Dimensions", value: "180cm L × 90cm D × 76cm H" },
      { label: "Chair Dimensions", value: "45cm W × 52cm D × 88cm H" },
      { label: "Table Material", value: "Solid mahogany, lacquer finish" },
      { label: "Chair Upholstery", value: "Foam-cushioned, stain-resistant fabric" },
      { label: "Set Includes", value: "1 table + 6 chairs" },
      { label: "Assembly", value: "Legs attach on-site, under 20 minutes" },
    ],
    shippingTime: "Standard delivery: 5 to 10 working days within Dhaka.",
  },
  {
    sku: "KG-BD029",
    name: "Orin — Teak Bed Frame, Queen",
    productType: "Bed Frame",
    image:
      "https://images.unsplash.com/photo-1752407828784-67a92663c866?auto=format&fit=crop&w=800&q=80",
    price: 38000,
    colors: ["Natural Teak"],
    application: ["Bedroom", "Master Suite"],
    description:
      "A queen-size platform bed frame in solid teak with a slatted base — no box spring needed. The headboard has a subtle reeded finish that catches light without overwhelming the room.",
    keyFeatures: [
      "Platform design — no box spring required, mattress sits directly on slats",
      "Reeded headboard detail, hand-finished",
      "Reinforced center support rail rated for queen mattresses up to 45kg",
      "Slats spaced for proper mattress ventilation",
    ],
    specifications: [
      { label: "Bed Size", value: "Queen (152cm × 203cm)" },
      { label: "Frame Material", value: "Solid teak" },
      { label: "Headboard Height", value: "110cm from floor" },
      { label: "Base Type", value: "Slatted, center-supported" },
      { label: "Assembly", value: "On-site assembly, roughly 40 minutes" },
    ],
    shippingTime: "Standard delivery: 5 to 12 working days within Dhaka.",
  },
  {
    sku: "KG-WR311",
    name: "Meher — 3-Door Wardrobe",
    productType: "Wardrobe",
    image:
      "https://images.unsplash.com/photo-1758072328635-586f3c121af2?auto=format&fit=crop&w=800&q=80",
    price: 32500,
    badge: { label: "New", variant: "new" },
    colors: ["Mango Wood Natural", "Charcoal"],
    application: ["Bedroom", "Walk-in Closet", "Guest Room"],
    description:
      "A 3-door wardrobe with one full-length hanging section, four internal shelves, and two drawers — finished on all sides so it can sit anywhere in the room, not just against a wall.",
    keyFeatures: [
      "Full-length hanging rod on one side, four adjustable shelves on the other",
      "Two soft-close drawers at the base for folded clothing",
      "Finished on all sides — safe to place as a room divider",
      "Anti-tip wall bracket included for added safety",
    ],
    specifications: [
      { label: "Dimensions", value: "150cm W × 58cm D × 200cm H" },
      { label: "Material", value: "Solid mango wood, engineered-wood back panel" },
      { label: "Storage", value: "1 hanging section, 4 shelves, 2 drawers" },
      { label: "Door Type", value: "3-door hinged, soft-close hinges" },
      { label: "Assembly", value: "On-site assembly required" },
    ],
    shippingTime: "Standard delivery: 5 to 12 working days within Dhaka.",
  },
  {
    sku: "KG-OF208",
    name: "Rezan — Home Office Desk",
    productType: "Writing Desk",
    image:
      "https://images.unsplash.com/photo-1755436612984-cb18dd2efbf6?auto=format&fit=crop&w=800&q=80",
    price: 11800,
    wasPrice: 13100,
    badge: { label: "-10%", variant: "sale" },
    colors: ["Natural Acacia"],
    application: ["Home Office", "Study Table", "Small Rooms"],
    description:
      "A compact writing desk with a single drawer and a cable cutout at the back — sized to fit against a wall in a small room without eating up floor space.",
    keyFeatures: [
      "Cable management cutout keeps power strips and cords out of sight",
      "Single soft-close drawer for stationery and small essentials",
      "Compact 110cm width fits easily in bedrooms and box rooms",
      "Solid acacia legs, no wobble on uneven flooring thanks to adjustable feet",
    ],
    specifications: [
      { label: "Dimensions", value: "110cm W × 55cm D × 75cm H" },
      { label: "Material", value: "Solid acacia" },
      { label: "Storage", value: "1 soft-close drawer" },
      { label: "Cable Management", value: "Rear cutout, 6cm diameter" },
      { label: "Assembly", value: "Legs attach on-site, under 15 minutes" },
    ],
    shippingTime: "Standard delivery: 3 to 7 working days within Dhaka.",
  },
  {
    sku: "KG-SF210",
    name: "Alira — 3-Seater Fabric Sofa",
    productType: "Sofa",
    image:
      "https://images.unsplash.com/photo-1755288556391-c4911fa13627?auto=format&fit=crop&w=800&q=80",
    price: 54900,
    badge: { label: "New", variant: "new" },
    colors: ["Charcoal Grey", "Sand Beige", "Olive"],
    application: ["Living Room", "Family Lounge", "TV Room"],
    description:
      "A 3-seater sofa built on a kiln-dried hardwood frame with high-resilience foam seating — firm enough to hold its shape, soft enough to sink into. The removable cushion covers make cleaning straightforward.",
    keyFeatures: [
      "Kiln-dried hardwood frame resists warping and pest damage",
      "High-resilience foam seating holds shape after years of daily use",
      "Removable, zip-off cushion covers for easy cleaning",
      "Tapered wooden legs in a matching finish",
    ],
    specifications: [
      { label: "Dimensions", value: "198cm W × 88cm D × 84cm H" },
      { label: "Seat Depth", value: "56cm" },
      { label: "Frame Material", value: "Kiln-dried hardwood" },
      { label: "Upholstery", value: "Woven fabric, removable covers" },
      { label: "Cushion Fill", value: "High-resilience foam" },
      { label: "Assembly", value: "Legs attach on-site, under 10 minutes" },
    ],
    shippingTime: "Standard delivery: 5 to 10 working days within Dhaka.",
  },
  {
    sku: "KG-OC118",
    name: "Draven — Ergonomic Office Chair",
    productType: "Office Chair",
    image:
      "https://images.unsplash.com/photo-1755436612984-cb18dd2efbf6?auto=format&fit=crop&w=800&q=80",
    price: 9200,
    colors: ["Black", "Grey Mesh"],
    application: ["Home Office", "Workstation", "Study Desk"],
    description:
      "A breathable mesh-back office chair with adjustable lumbar support and armrests, built for people who sit for long stretches at a desk and need the chair to keep up.",
    keyFeatures: [
      "Breathable mesh backrest reduces heat build-up during long sessions",
      "Adjustable lumbar support and height-adjustable armrests",
      "Gas-lift height adjustment with tilt-lock mechanism",
      "Smooth-rolling casters rated for both tile and carpet",
    ],
    specifications: [
      { label: "Seat Height Range", value: "44cm – 54cm" },
      { label: "Backrest Material", value: "Breathable mesh" },
      { label: "Base", value: "5-star nylon base, gas-lift cylinder" },
      { label: "Armrests", value: "Height-adjustable" },
      { label: "Weight Capacity", value: "Up to 130kg" },
      { label: "Assembly", value: "On-site assembly, roughly 15 minutes" },
    ],
    shippingTime: "Standard delivery: 3 to 7 working days within Dhaka.",
  },
  {
    sku: "KG-BK044",
    name: "Novi — 5-Tier Bookshelf",
    productType: "Bookshelf",
    image:
      "https://images.unsplash.com/photo-1758072328635-586f3c121af2?auto=format&fit=crop&w=800&q=80",
    price: 15600,
    colors: ["Natural Oak", "Walnut"],
    application: ["Living Room", "Study Room", "Home Library"],
    description:
      "An open 5-tier bookshelf in solid oak, wide enough for oversized hardcovers on the lower shelves and light enough in profile to avoid boxing in a small room.",
    keyFeatures: [
      "Graduated shelf spacing — taller gaps at the bottom for oversized books",
      "Open-back design keeps the room from feeling closed in",
      "Reinforced back panel bracing prevents leaning over time",
      "Anti-tip wall bracket included",
    ],
    specifications: [
      { label: "Dimensions", value: "80cm W × 30cm D × 180cm H" },
      { label: "Material", value: "Solid oak" },
      { label: "Shelves", value: "5, fixed" },
      { label: "Max Load per Shelf", value: "20kg evenly distributed" },
      { label: "Assembly", value: "On-site assembly, roughly 25 minutes" },
    ],
    shippingTime: "Standard delivery: 3 to 7 working days within Dhaka.",
  },
  {
    sku: "KG-DC077",
    name: "Kavi — Dining Chair (Set of 2)",
    productType: "Dining Chair",
    image:
      "https://images.unsplash.com/photo-1758977403403-c51ef509e788?auto=format&fit=crop&w=800&q=80",
    price: 13400,
    colors: ["Natural Wood", "Espresso"],
    application: ["Dining Room", "Kitchen Table", "Extra Seating"],
    description:
      "A pair of solid-wood dining chairs with a foam-cushioned seat and a slightly angled backrest — comfortable enough for long dinners, sturdy enough for daily wear.",
    keyFeatures: [
      "Sold as a matched pair for consistent finish and grain",
      "Foam-cushioned seat upholstered in wipeable fabric",
      "Cross-braced legs for stability on tile and wood floors",
      "Stackable design for easy storage when not in use",
    ],
    specifications: [
      { label: "Dimensions (each)", value: "44cm W × 50cm D × 86cm H" },
      { label: "Material", value: "Solid wood, foam-cushioned seat" },
      { label: "Set Includes", value: "2 chairs" },
      { label: "Upholstery", value: "Wipeable woven fabric" },
      { label: "Assembly", value: "Fully assembled on delivery" },
    ],
    shippingTime: "Standard delivery: 3 to 7 working days within Dhaka.",
  },
  {
    sku: "KG-CST01",
    name: "Made-to-Order — Any Size",
    productType: "Custom Furniture",
    image:
      "https://images.unsplash.com/photo-1779031242515-205111711b23?auto=format&fit=crop&w=800&q=80",
    price: null,
    ctaLabel: "Ask on WhatsApp",
    colors: ["Your choice of finish"],
    application: ["Any Room", "Non-Standard Spaces", "Matching Existing Furniture"],
    description:
      "Send us a size, a reference photo, or a rough sketch and we'll quote a custom piece built to fit your space exactly — from a single odd-sized shelf to a full room of matching furniture.",
    keyFeatures: [
      "Built to your exact measurements — no compromise for awkward spaces",
      "Choice of wood species and finish to match existing furniture",
      "Free in-home measurement visits within Dhaka",
      "Design sign-off before production begins, no surprises",
    ],
    specifications: [
      { label: "Dimensions", value: "Made to your measurements" },
      { label: "Material", value: "Your choice of wood and finish" },
      { label: "Quote Turnaround", value: "Within 24–48 hours of details shared" },
      { label: "Lead Time", value: "Varies by piece, discussed at quote stage" },
    ],
    shippingTime: "Delivery timeline confirmed at the quote stage, based on the piece.",
  },
];

export const roomSections = [
  {
    title: "Popular in Living Room",
    skus: ["KG-SF102", "KG-SF210", "KG-BK044", "KG-DC077"],
  },
  {
    title: "Popular in Dining",
    skus: ["KG-DN514","KG-SF102","KG-BK044", "KG-DC077"],
  },
  {
    title: "Popular in Bedroom",
    skus: ["KG-BD029","KG-SF102", "KG-DN514", "KG-WR311"],
  },
  {
    title: "Popular in Office",
    skus: ["KG-OF208", "KG-OC118","KG-SF210","KG-SF102"],
  },
];

export const faqs = [
  {
    q: "How long does delivery take?",
    a: "Most in-stock items arrive within 3 to 12 working days in Dhaka, depending on the piece — check the shipping note on each product page for its specific timeline. Custom orders are confirmed at the quote stage.",
  },
  {
    q: "Do you deliver outside Dhaka?",
    a: "Yes. We deliver furniture across Bangladesh. Delivery time and charges may vary depending on the location, product size, and delivery method.",
  },
  {
    q: "How much is the delivery charge?",
    a: "Delivery charges depend on the product, order size, and delivery location. The exact delivery cost will be confirmed before your order is finalized.",
  },
  {
    q: "Is assembly included?",
    a: "Yes. Larger pieces like beds, wardrobes, and dining sets are assembled on-site by our team at delivery. Smaller items like chairs and side tables usually arrive fully assembled.",
  },
  {
    q: "Can you build a custom size?",
    a: "Yes — send us a measurement, a reference photo, or a rough sketch over WhatsApp and we'll quote a custom piece, usually within 24–48 hours.",
  },
  {
    q: "Can I customize the color or fabric?",
    a: "Yes. Selected furniture can be customized with different colors, fabrics, finishes, and materials. Available options depend on the specific product.",
  },
  {
    q: "What materials do you use?",
    a: "We use carefully selected materials including solid wood, engineered wood, plywood, metal, premium fabrics, and other materials depending on the product design and requirements.",
  },
  {
    q: "Can I see the furniture before ordering?",
    a: "Yes. You can visit our showroom to view selected products, materials, colors, and finishes. You can also contact us to confirm showroom availability before visiting.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept bKash, Nagad, bank transfer, and cash on delivery within Dhaka. Payment details are confirmed once your order is finalized over WhatsApp.",
  },
  {
    q: "Do I need to pay an advance for custom orders?",
    a: "Yes. Custom-made furniture generally requires an advance payment before production begins. The required amount will be confirmed when your custom order is finalized.",
  },
  {
    q: "Can I cancel my order?",
    a: "Orders can be cancelled before production or dispatch, subject to our cancellation policy. Custom-made orders may not be eligible for cancellation once production has started.",
  },
  {
    q: "Can I return or exchange a product?",
    a: "Return and exchange eligibility depends on the product and its condition. Please contact our support team as soon as possible if you receive a damaged, defective, or incorrect item.",
  },
  {
    q: "What happens if my furniture arrives damaged?",
    a: "Please notify our delivery team immediately and share photos or videos of the issue. We'll review the case and arrange the appropriate replacement, repair, or solution according to our policy.",
  },
  {
    q: "Do you provide a warranty?",
    a: "Every frame comes with a 3-year structural warranty against manufacturing defects. Upholstery and finish are covered for 1 year under normal use.",
  },
  {
    q: "How can I take care of my furniture?",
    a: "Keep furniture away from excessive moisture and direct sunlight, clean surfaces with suitable products, and avoid placing excessive weight on items beyond their intended use. Specific care instructions may vary by material.",
  },
  {
    q: "How can I track my order?",
    a: "Once your order is confirmed, we'll provide updates about production, dispatch, and delivery. You can also contact our support team through WhatsApp or phone for the latest order status.",
  },
  {
    q: "Can I order furniture for my office or restaurant?",
    a: "Absolutely. We provide furniture solutions for homes, offices, restaurants, cafes, hotels, and other commercial spaces. Bulk and project-based orders can be discussed with our team.",
  },
  {
    q: "Do you offer bulk or corporate orders?",
    a: "Yes. We offer bulk orders for offices, restaurants, hotels, apartments, and other commercial projects. Contact us with your requirements for a customized quotation.",
  },
];

export function formatTaka(amount: number) {
  return `Tk ${amount.toLocaleString("en-BD")}`;
}