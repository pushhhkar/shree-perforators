export const companyInfo = {
  name: "Kissan Perforators",
  shortName: "Kissan Perforators",
  tagline: "Precision Engineered. Built to Last.",
  heroSubtitle:
    "50+ years of manufacturing excellence in perforated metals, wire mesh, and laser cutting solutions for India's most demanding industries.",
  established: 1970,
  yearsInBusiness: new Date().getFullYear() - 1970,
  plants: ["Rewari, Haryana"],
  leadership: [
    { name: "Mr. Inder Jangid", role: "Director" },
    { name: "Mr. Sham Jangid", role: "Director" },
  ],
  contact: {
    address: "Kissan Vatika, Konsiwas Road, Rewari 123401 Haryana",
    phones: ["+91 9416069223"],
    email: "kissanperforators1@rediffmail.com",
    whatsapp: "https://wa.me/919416069223",
  },
  stats: [
    { value: "55+", label: "Years of Experience" },
    { value: "2", label: "Manufacturing Plants" },
    { value: "500+", label: "Happy Clients" },
    { value: "6", label: "Product Categories" },
  ],
};

export interface ProductDetails {
  materials: string[];
  categories?: string[];
  characteristics?: string[];
  applications: string[];
  strengths?: string[];
  benefits?: { title: string; desc: string }[];
  terminology?: string[];
  technicalNotes?: string[];
  features?: string[];
  meshTypes?: string[];
  orderingDetails?: { label: string; desc: string }[];
  weaveTypes?: { name: string; desc: string; image?: string }[];
  gallery: string[];
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  tags: string[];
  details: ProductDetails | null;
}

export const products: Product[] = [
  {
    id: 1,
    slug: "metal-perforated-sheets",
    name: "Metal Perforated Sheets",
    description:
      "We are a leading Manufacturer, Supplier, and Exporter of Metal Perforated Sheets from Pune, Maharashtra, India. We deliver precision-punched sheets for industrial, filtration, and architectural needs.",
    icon: "Grid",
    image: "https://www.shreeperforators.com/images/metal-structure.png",
    tags: ["SS", "MS", "Aluminum"],
    details: {
      materials: [
        "Carbon Steel",
        "Stainless Steel",
        "Aluminum",
        "Galvanized Steel",
        "Copper",
        "Brass",
        "Titanium",
        "PVC",
        "PP Sheet",
      ],
      categories: [
        "CNC Perforating",
        "CNC Turret Perforating",
        "Multi Perforation",
        "Coil to Coil Perforating",
        "Coil to Pieces Perforating",
        "CNC Laser Cutting",
      ],
      characteristics: [
        "Readily formed",
        "Accuracy of Size",
        "Can be painted, polished, or Electro Plated",
        "Superior abrasion resistance",
        "Easy installation",
        "Attractive appearance",
        "Wide range of thickness available",
        "Largest selection of hole size and patterns",
        "Uniform sound abatement",
        "Light weight",
        "Excellent wear life and durable",
      ],
      applications: [
        "Architectural decoration",
        "Chemical machinery",
        "Pharmaceutical equipment",
        "Food and beverage machines",
        "Harvesters",
        "Dry cleaning machines",
        "Stone crushing machines",
        "Automobile filters",
        "Refrigeration equipments",
        "Silencing equipment",
        "Central air conditioning",
        "Speakers",
        "Crafts",
        "Paper making",
        "Sugar Industries",
        "Conveyor systems",
      ],
      strengths: [
        "We Punch up to 12 mm of Thickness Plate.",
        "Can punch with Hole size up to the thickness in any metal.",
        "Our Maximum width handling capacity is 2200mm (W) X 4000mm (L).",
        "Facility of prompt development of any customized perforation job.",
        "In-house facility to serve products with Shearing, Bending and Leveling with the highest quality and accuracy.",
        "Specialization in bow (warpage) control in Perforated Sheets.",
      ],
      gallery: [
        "https://www.shreeperforators.com/images/metal-structure1.png",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-11.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-12.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-13.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-15.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets.gif",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheet.gif",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheet.png",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-1.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets.png",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-2.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-10.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-9.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-17.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-18.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-19.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-20.jpg",
        "https://www.shreeperforators.com/products-gallery/metal-perforated-sheets-21.jpg",
      ],
    },
  },
  {
    id: 2,
    slug: "interior-perforated-sheets",
    name: "Interior Perforated Sheets",
    description:
      "Aesthetically designed perforated metal panels perfect for interior acoustics, ceilings, and decorative partitions.",
    icon: "Layout",
    image: "https://www.shreeperforators.com/products-gallery/interior-perforated-sheets.jpg",
    tags: ["Acoustics", "Decorative"],
    details: {
      materials: [],
      applications: [],
      gallery: [
        "https://www.shreeperforators.com/products-gallery/interior-perforated-sheets.gif",
        "https://www.shreeperforators.com/products-gallery/interior-perforated-sheet.jpg",
        "https://www.shreeperforators.com/products-gallery/interior-perforated-sheets.png",
        "https://www.shreeperforators.com/products-gallery/interior-perforated-sheets-3.jpg",
        "https://www.shreeperforators.com/products-gallery/interior-perforated-sheet.png",
        "https://www.shreeperforators.com/products-gallery/interior-perforated-sheet.gif",
        "https://www.shreeperforators.com/products-gallery/interior-perforated-sheets-1.jpg",
      ],
    },
  },
  {
    id: 3,
    slug: "finished-perforated-sheets",
    name: "Finished Perforated Sheets",
    description:
      "Ready-to-install perforated sheets with premium surface finishing, polishing, powder coating, and edge treatments.",
    icon: "Layers",
    image: "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets.gif",
    tags: ["Polished", "Powder Coated"],
    details: {
      materials: [],
      applications: [],
      gallery: [
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets.jpg",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets.png",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheet.gif",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets-1.jpg",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets-2.jpg",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets-3.jpg",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets-5.jpg",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets-6.jpg",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets-7.jpg",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets-8.jpg",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets-9.jpg",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets-4.jpg",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheet.jpg",
        "https://www.shreeperforators.com/products-gallery/finished-perforated-sheets-10.jpg",
      ],
    },
  },
  {
    id: 4,
    slug: "expanded-metal-perforated-sheets",
    name: "Expanded METAL Perforated Sheets",
    description:
      "We are a Manufacturer, Supplier, and Exporter of Expanded Metal Perforated Sheets from Pune, Maharashtra, India. Manufactured from a single piece of metal sheet, it offers an ideal lightweight solution whilst maintaining high strength.",
    icon: "Expand",
    image: "https://www.shreeperforators.com/images/long-way.png",
    tags: ["Lightweight", "Anti-Slip", "Zero Waste"],
    details: {
      materials: [
        "Stainless Steel",
        "Low Carbon Steel",
        "Brass",
        "Copper",
        "Aluminum",
        "Galvanized Steel",
        "Titanium",
        "Nickel Sheet",
      ],
      categories: ["Diamond", "Square", "Hexagonal", "Grating", "Half Round"],
      applications: [
        "Architectural decoration",
        "Filters & Baskets",
        "Air filtration units",
        "Machine guards",
        "Animal cages",
        "Electrical equipment window protection",
        "Crane walkways",
        "Safety doors",
        "Room dividers",
        "Decorative ceilings",
        "Highway fencing",
        "Fan covers / guards",
        "Building plaster trims",
      ],
      benefits: [
        {
          title: "Minimum Waste",
          desc: "Created by slitting and stretching material to create holes rather than punching it out.",
        },
        {
          title: "Cost Saving",
          desc: "A major benefit compared to other processes because it doesn't generate scrap.",
        },
        {
          title: "Aesthetics",
          desc: "Can be beautified by powder coating, anodizing, or hot dip coating. Can be combined with glass/plastics.",
        },
        {
          title: "Strength to Weight Ratio",
          desc: "An ideal light-weighting solution whilst also maintaining structural strength.",
        },
        {
          title: "Anti-Skid",
          desc: "The knuckles formed by expanding metal give sound grip underfoot, ideal for stair treads, ramps, and walkways.",
        },
        {
          title: "Versatile Formability",
          desc: "Can be welded as per requirement, deep drawn, and easily folded.",
        },
      ],
      terminology: [
        "SWD: Short way of Diamond",
        "LWD: Long Way of Diamond",
        "BOND: Where two strands intersect",
        "Strand Width (Dent): Length of the metal used to produce one strand",
        "Strand Thickness: Gauge thickness",
        "LWM (width): Mesh sheet size, the distance of LWD direction",
        "SWM (length): Mesh sheet size, the distance of SWD direction",
      ],
      technicalNotes: [
        "Standard Width: 900mm, 1250mm, 1500mm",
        "Available in customized lengths as well as in coil form.",
        "Maximum Thickness: 6mm",
      ],
      gallery: [
        "https://www.shreeperforators.com/images/long-way1.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal1.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal2.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal3.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal4.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal5.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal6.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal7.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal8.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal9.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal10.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal11.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal12.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal13.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal15.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal16.png",
        "https://www.shreeperforators.com/products-gallery/expanded-metal17.png",
      ],
    },
  },
  {
    id: 5,
    slug: "wire-mesh",
    name: "Wire Mesh",
    description:
      "We are a Manufacturer, Supplier, and Exporter of Wire Meshes, Welded Mesh, and Welded Wire Mesh from Pune, Maharashtra, India. Our wire mesh provides exceptional durability for industrial filtration, screening, and architectural use.",
    icon: "LayoutGrid",
    image: "https://www.shreeperforators.com/products-gallery/wire-mesh2.jpg",
    tags: ["Woven", "Welded", "High Tensile"],
    details: {
      materials: [
        "Stainless Steel",
        "Carbon Steel",
        "Low Carbon Steel",
        "Brass",
        "Copper",
        "Aluminum",
        "Galvanized Steel",
        "Titanium",
        "Nickel",
      ],
      applications: [
        "Filtration and separation Industries",
        "Building & Construction",
        "Window and Safety Guard",
        "Refinery Oil Fields",
        "Decorative Application",
        "Food Industry",
        "Heat Treating Industries",
        "Petro Chemical Industries",
        "Automobile Industries",
        "Paper Industries",
        "Sugar Industries",
      ],
      meshTypes: ["Plain Weave", "Twill Weaves", "Crimped Weaves"],
      orderingDetails: [
        { label: "Quantity", desc: "Number of pieces and/or rolls." },
        { label: "Dimensions", desc: "Length and width of pieces and/or rolls." },
        { label: "Material", desc: "Specify the exact metal or alloy." },
        {
          label: "Aperture width (w)",
          desc: "Mesh count (per linear inch) or number of meshes per cm² may likewise be stated instead of the aperture width.",
        },
        {
          label: "Wire diameter (d)",
          desc: "Specify the exact gauge or millimeter thickness.",
        },
        {
          label: "Type of weaving processing",
          desc: "If necessary for your specific application.",
        },
        {
          label: "Post weaving processing",
          desc: "If desired (e.g., coating, cutting).",
        },
        {
          label: "Shaped parts filters",
          desc: "Provide samples, sketches or drawings, preferably with permissible tolerance.",
        },
        {
          label: "Samples",
          desc: "Should you have a sample of the wire cloth employed so far, kindly send it to us. We shall then determine it in our laboratory.",
        },
        {
          label: "Repeat order",
          desc: "So as to furnish you with the correct material either let us have a roll-label or provide the exact technical data of previous order.",
        },
      ],
      weaveTypes: [
        {
          name: "Plain Weave Wire Cloth",
          image: "https://www.shreeperforators.com/images/plain-weave-wire-cloth.jpg",
          desc: "Each warp wire passes over and under the successive weft wire and vice versa resulting in precise mesh opening and maximum cloth stability. The standard cloth for all purposes.",
        },
        {
          name: "Twill Weave",
          image: "https://www.shreeperforators.com/images/twill-weave.jpg",
          desc: "The warp wire passes over and under two weft wires and vice versa. This type of weave allows the use of larger wire diameters to meet process requirements.",
        },
        {
          name: "Plain Dutch Weave",
          image: "https://www.shreeperforators.com/images/plain-dutch-weave.jpg",
          desc: "Weave pattern similar to plain woven cloths, however, the warp wires are larger and spaced farther apart than the weft wires. Mainly used for precoat filters and vacuum filters.",
        },
        {
          name: "Dutch Twill Weave",
          image: "https://www.shreeperforators.com/images/dutch-twill-weave.jpg",
          desc: "A Dutch Weave, but woven in a twill pattern which enables twice as many weft wires to be woven in the same area as a Plain Dutch Weave to achieve a finer filter opening. Typically produced for very fine filtration applications—10 micron and finer.",
        },
        {
          name: "Tele Weaves (5 heddle-Atlas)",
          image: "https://www.shreeperforators.com/images/tele-weaves.jpg",
          desc: "4 over 1 under weave pattern. This weave permits the use of extremely strong wires with fine mesh opening resulting in a smooth and wear-resistant surface. Used in vacuum filters, centrifuges, dewatering sieves, and distillation columns.",
        },
        {
          name: "PZ-Microdur Cloth",
          image: "https://www.shreeperforators.com/products-gallery/wire-meshes.jpg",
          desc: "A Reverse Plain Dutch Weave. The warp wires are smaller & spaced closer together than the weft wires. This weave allows the use of high tensile wires which offers the most durable & stable fine filter cloth. The Reverse Twilled Dutch weave (KPZ-Microdur) is woven under the same preferences & gives in special versions extreme rigid cloths with filtration grade down to 45 micron.",
        },
      ],
      gallery: [
        "https://www.shreeperforators.com/products-gallery/wire-mesh1.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-mesh.png",
        "https://www.shreeperforators.com/products-gallery/wire-mesh2.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-mesh3.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-mesh4.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-meshe-1.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-meshe-2.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-meshe-3.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-meshe-5.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-meshe-8.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-meshe-9.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-meshe-10.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-meshe-12.jpg",
        "https://www.shreeperforators.com/products-gallery/wire-meshe-13jpg.jpg",
      ],
    },
  },
  {
    id: 6,
    slug: "perforated-cable-tray",
    name: "Perforated Cable Tray",
    description:
      "We are a Manufacturer, Supplier, and Exporter of Perforated Cable Trays from Pune, Maharashtra, India. Known as the backbone of the Electrical Industry, our trays provide robust cable handling and distribution solutions.",
    icon: "Cable",
    image: "https://www.shreeperforators.com/products-gallery/perforated-cable-tray.jpg",
    tags: ["Industrial", "Electrical", "Galvanized"],
    details: {
      materials: [
        "Carbon Steel",
        "Stainless Steel",
        "Aluminum",
        "Galvanized Steel",
        "Hot dip Galvanized",
      ],
      features: [
        "Can be readily formed with high accuracy of size",
        "Can be painted, polished, or Electro Plated",
        "Superior abrasion resistance and excellent wear life",
        "Easy installation with an attractive appearance",
        "Wide range of thickness available",
        "Largest selection of hole size, pattern and configuration",
        "Highly durable for heavy-duty applications",
      ],
      applications: [
        "Cable handling of Buildings",
        "Power distribution Industries",
        "Control units",
        "Communication units",
        "Commercial Construction",
        "Industrial Construction",
      ],
      gallery: [
        "https://www.shreeperforators.com/products-gallery/perforated-cable-tray.jpg",
        "https://www.shreeperforators.com/products-gallery/perforated-cable-tray1.jpg",
        "https://www.shreeperforators.com/products-gallery/perforated-cable-tray2.jpg",
        "https://www.shreeperforators.com/products-gallery/perforated-cable-tray3.jpg",
        "https://www.shreeperforators.com/products-gallery/perforated-cable-tray4.jpg",
      ],
    },
  },
];

export const applications = [
  {
    id: 1,
    industry: "Automotive",
    description: "Filters, grilles, heat shields, and acoustic dampening panels.",
    icon: "Car",
  },
  {
    id: 2,
    industry: "Acoustics & Sound Control",
    description: "Speaker grilles, soundproofing panels, and noise control enclosures.",
    icon: "Volume2",
  },
  {
    id: 3,
    industry: "Furniture & Accessories",
    description: "Decorative metal panels, chair components, and custom fixtures.",
    icon: "Armchair",
  },
  {
    id: 4,
    industry: "Fabrication & Engg",
    description: "Custom fabricated parts, guards, enclosures, and structural components.",
    icon: "Wrench",
  },
  {
    id: 5,
    industry: "Construction & Architectural",
    description: "Facade cladding, sunscreens, balustrades, and decorative screens.",
    icon: "Building2",
  },
  {
    id: 6,
    industry: "Filters & Screens",
    description: "Industrial filtration, grading screens, and separation meshes.",
    icon: "Filter",
  },
  {
    id: 7,
    industry: "Food Processing & Pharma",
    description: "Food-grade mesh conveyor belts, sieves, and sterile processing filters.",
    icon: "FlaskConical",
  },
  {
    id: 8,
    industry: "Washing Machines",
    description: "Perforated drums, filter meshes, and specialized draining components.",
    icon: "Disc",
  },
];

export const videos = [
  {
    id: "FeEvlN85B6M",
    title: "Metal Perforated Sheets Manufacturing",
    description:
      "A glimpse into our state-of-the-art facility and precision metal perforation process.",
  },
  {
    id: "kvzuWRaALzQ",
    title: "Advanced Wire Mesh Production",
    description:
      "Watch our heavy-duty automated machinery produce high-quality wire mesh with exact tolerances.",
  },
];

export const locations = [
  {
    name: "Kissan Perforators",
    address: "Kissan Vatika, Konsiwas Road, Rewari 123401 Haryana",
    mobile: "+91 9416069223",
    email: "kissanperforators1@rediffmail.com",
  },
];

export const sisterSites = [
  { label: "www.metalperforatedsheets.com", url: "https://www.metalperforatedsheets.com" },
  { label: "www.metalperforation.co.in", url: "https://www.metalperforation.co.in" },
  { label: "www.wiremeshindia.net", url: "https://www.wiremeshindia.net" },
  { label: "www.jaishreefiltration.com", url: "https://www.jaishreefiltration.com" },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Profile", href: "/profile" },
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Video", href: "/video" },
  { label: "Applications", href: "/applications" },
  { label: "Contact", href: "/contact" },
  { label: "Enquiry", href: "/enquiry" },
];
