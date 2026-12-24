export const COMPANY = {
  name: "Hebei Xiangjinxin Metal Products Co., Ltd.",
  shortName: "Xiangjinxin",
  creditCode: "91130408MAEMXJG14R",
  address:
    "Row 2 No. 3, West Industrial Zone, Xisuining Village, Liuying Town, Yongnian District, Handan, Hebei, China",
  established: "19 June 2025",
  email: "sales@xiangjinxin-fasteners.com",
  positioning:
    "Industrial fastener manufacturer and wholesale supplier for standard, high-strength and drawing-based custom applications.",
};

export type Product = {
  slug: string;
  name: string;
  summary: string;
  specs: { label: string; value: string }[];
  custom?: boolean;
  applications: string[];
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  products: Product[];
};

export const categories: Category[] = [
  {
    "slug": "bolts",
    "name": "Industrial Bolts",
    "short": "Bolts",
    "intro": "Stainless steel 304 / A2 / 1.4301",
    "products": [
      {
        "slug": "hex-bolts",
        "name": "Hex bolts — DIN 933 / ISO 4017",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "DIN 933 / ISO 4017"
          },
          {
            "label": "Size",
            "value": "M4, M5, M6, M8, M10, M12, M14, M16, M18, M20, M22, M24, M27, M30"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-2",
        "name": "Socket head cap screws — DIN 912 / ISO 4762",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "DIN 912 / ISO 4762"
          },
          {
            "label": "Size",
            "value": "M2.5, M3, M4, M5, M6, M8, M10, M12, M14, M16, M18, M20"
          }
        ],
        "applications": []
      }
    ]
  },
  {
    "slug": "nuts",
    "name": "Industrial Nuts",
    "short": "Nuts",
    "intro": "Stainless steel 304 / A2 / 1.4301",
    "products": [
      {
        "slug": "variant-1",
        "name": "Hex weld nut (DIN 929)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Schweißmutter, Sechskant (DIN 929)"
          },
          {
            "label": "Size",
            "value": "M4, M5, M6, M8, M10, M12, M16"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-2",
        "name": "Hex nut DIN 934",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Sechskantmutter DIN 934"
          },
          {
            "label": "Size",
            "value": "M3, M4, M5, M6, M8, M10, M12, M14, M16, M18, M20, M22, M24, M27, M30, M33, M36"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-3",
        "name": "Extra-high hex nut (GB 6175)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Sechskantmutter, extra hoch (GB 6175)"
          },
          {
            "label": "Size",
            "value": "M6, M8, M10, M12, M14, M16, M18, M20"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-4",
        "name": "Cage nut",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Käfigmutter"
          },
          {
            "label": "Size",
            "value": "M5, M6, M8, M10"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-5",
        "name": "High hex nut (GB 6170)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Sechskantmutter, hohe Form (GB 6170)"
          },
          {
            "label": "Size",
            "value": "M5, M6, M8, M10, M12, M14, M16, M18, M20, M22, M24"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-6",
        "name": "Left-hand thread hex nut",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Sechskantmutter Linksgewinde"
          },
          {
            "label": "Size",
            "value": "M6, M8, M10, M12, M14, M16, M18, M20"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-7",
        "name": "Square weld nut (GB 928)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Schweißmutter, Vierkant (GB 928)"
          },
          {
            "label": "Size",
            "value": "M4, M5, M6, M8, M10, M12"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-8",
        "name": "Square nut DIN 557",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Vierkantmutter DIN 557"
          },
          {
            "label": "Size",
            "value": "M3, M4, M5, M6, M8, M10, M12"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-9",
        "name": "Nylon insert cap nut DIN 986",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Hutmutter mit Kunststoffeinsatz DIN 986"
          },
          {
            "label": "Size",
            "value": "M5, M6, M8, M10"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-10",
        "name": "Nylon insert lock nut DIN 985",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Sechskantmutter mit Kunststoffeinsatz DIN 985"
          },
          {
            "label": "Size",
            "value": "M3, M4, M5, M6, M8, M10, M12, M14, M16, M18, M20"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-11",
        "name": "Half-hex knurled nut (DIN 178806)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Rändelmutter, halbsechskant (DIN 178806)"
          },
          {
            "label": "Size",
            "value": "M3, M4, M5, M6, M8, M10, M12"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-12",
        "name": "Flat knurled nut (DIN 178801)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Rändelmutter, flach gerändert (DIN 178801)"
          },
          {
            "label": "Size",
            "value": "M3, M4, M5, M6, M8, M10, M12"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-13",
        "name": "Castellated nut (GB 6181)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Kronenmutter (GB 6181)"
          },
          {
            "label": "Size",
            "value": "M8, M10, M12, M14, M16, M18, M20, M22, M24"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-14",
        "name": "Hex flange nut DIN 6923",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Sechskantmutter mit Flansch DIN 6923"
          },
          {
            "label": "Size",
            "value": "M3, M4, M5, M6, M8, M10, M12, M14, M16, M20"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-15",
        "name": "Non-serrated hex flange nut (DI…",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Sechskantmutter mit Flansch, ohne Verzahnung (DI"
          },
          {
            "label": "Size",
            "value": "M3, M4, M5, M6, M8, M10, M12, M16"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-16",
        "name": "Self-locking hex flange nut DIN…",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Sechskantmutter mit Flansch, selbstsichernd DIN"
          },
          {
            "label": "Size",
            "value": "M3, M4, M5, M6, M8, M10, M12, M16"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-17",
        "name": "Conical knurled nut",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Rändelmutter, konisch"
          },
          {
            "label": "Size",
            "value": "M6, M8, M10, M12"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-18",
        "name": "Cap nut DIN 1587",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Hutmutter DIN 1587"
          },
          {
            "label": "Size",
            "value": "M3, M4, M5, M6, M8, M10, M12, M14, M16, M18, M20, M22, M24"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-19",
        "name": "Fine-thread hex nut (DIN 934)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Sechskantmutter Feingewinde (DIN 934)"
          },
          {
            "label": "Size",
            "value": "10*1.0, 10*1.25, 12*1.0, 12*1.25, 12*1.5, 14*1.5, 16*1.5, 18*1.5, 20*1.5, 20*2.0, 6*0.75, 8*1.0"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-20",
        "name": "Fine-thread cap nut (DIN 1587)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Hutmutter Feingewinde (DIN 1587)"
          },
          {
            "label": "Size",
            "value": "M8, 10*1.0, 10*1.25, 12*1.25, 12*1.5, 16*1.5, 8*1.0"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-21",
        "name": "Fine-thread thin hex nut (DIN 439)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Flache Sechskantmutter Feingewinde (DIN 439)"
          },
          {
            "label": "Size",
            "value": "10*1.0, 10*1.25, 12*1.0, 12*1.25, 12*1.5, 14*1.5, 16*1.5, 18*1.5, 20*1.5, 20*2.0, 8*1.0"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-22",
        "name": "Thin hex nut DIN 439",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Flache Sechskantmutter DIN 439"
          },
          {
            "label": "Size",
            "value": "M5, M6, M8, M10, M12, M14, M16, M18, M20"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-23",
        "name": "Wing nut DIN 315",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Flügelmutter DIN 315"
          },
          {
            "label": "Size",
            "value": "M3, M4, M5, M6, M8, M10, M12"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-24",
        "name": "All-metal lock nut (GB 6184)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Sechskantmutter, metallisch sichernd (GB 6184)"
          },
          {
            "label": "Size",
            "value": "M4, M5, M6, M8, M10, M12, M14, M16, M20"
          }
        ],
        "applications": []
      }
    ]
  },
  {
    "slug": "anchor-bolts",
    "name": "Washers, Spring Washers & Special Washers",
    "short": "Washers, Spring Washers & Special Washers",
    "intro": "Stainless steel 304 / A2 / 1.4301",
    "products": [
      {
        "slug": "variant-1",
        "name": "Flat washer DIN 125",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Unterlegscheibe DIN 125"
          },
          {
            "label": "Size",
            "value": "Φ3*7*0.5, Φ4*9*0.8, Φ5*10*0.8, Φ5*10*1.0, Φ6*12*1.0, Φ6*12*1.2, Φ6*12*1.5, Φ8*16*1.2, Φ8*16*1.5, Φ10*20*1.5, Φ10*20*2.0, Φ12*24*1.5, Φ12*24*2.0, Φ14*28*2.0, Φ16*30*2.0, Φ16*30*3.0, Φ18*34*3.0, Φ20*37*3.0, Φ22*39*3.0, Φ24*44*3.0, Φ24*44*4.0, Φ27*50*3.0, Φ27*50*4.0, Φ30*56*4.0, Φ33*60*4.0, Φ36*66*5.0"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-2",
        "name": "Spring washer (GB 93 / DIN 127)",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Federring (GB 93 / DIN 127)"
          },
          {
            "label": "Size",
            "value": "Φ3, Φ4, Φ5, Φ6, Φ8, Φ10, Φ12, Φ14, Φ16, Φ18, Φ20, Φ22, Φ24, Φ27, Φ30, Φ33, Φ36"
          }
        ],
        "applications": []
      },
      {
        "slug": "variant-3",
        "name": "Large-series washer DIN 9021",
        "summary": "Stainless steel 304 / A2 / 1.4301",
        "specs": [
          {
            "label": "Material",
            "value": "304 / A2 / 1.4301"
          },
          {
            "label": "Standard",
            "value": "Unterlegscheibe DIN 9021"
          },
          {
            "label": "Size",
            "value": "Φ3*9*0.8, Φ4*12*1.0, Φ5*15*1.2, Φ6*18*1.2, Φ6*18*1.5, Φ8*24*1.5, Φ8*24*2.0, Φ10*30*1.5, Φ10*30*2.0, Φ10*30*3.0, Φ12*37*2.0, Φ12*37*3.0, Φ14*44*3.0, Φ16*50*3.0, Φ18*50*3.0, Φ18*56*4.0, Φ20*60*4.0, Φ22*66*4.0, Φ24*72*4.0"
          }
        ],
        "applications": []
      }
    ]
  }
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export type Industry = {
  slug: string;
  name: string;
  headline: string;
  description: string;
  products: string[];
  cta: string;
};

const industryDefinitions: Industry[] = [
  {
    slug: "construction",
    name: "Construction",
    headline: "Construction Fasteners & Anchoring",
    description:
      "Anchoring and structural fastening components for building, civil and site works.",
    products: [
      "Anchor bolts",
      "Foundation bolts",
      "Expansion bolts",
      "Chemical anchors",
      "Sleeve anchors",
      "U-bolts",
      "Washers",
    ],
    cta: "Request Construction Quote",
  },
  {
    slug: "steel-structures",
    name: "Steel Structures",
    headline: "Fasteners for Steel Structures",
    description:
      "High-strength and structural fastening components for fabricated steel construction.",
    products: [
      "High-strength bolts",
      "Tension control bolts",
      "Heavy nuts",
      "Washers",
      "Anchor bolts",
      "Welding studs",
    ],
    cta: "Request Structural Fastener Quote",
  },
  {
    slug: "machinery",
    name: "Machinery",
    headline: "Fasteners for Machinery Manufacturing",
    description: "Standard and drawing-based fasteners for OEM machinery production.",
    products: [
      "High-strength bolts",
      "Socket screws",
      "Studs",
      "Locking nuts",
      "Pins",
      "Retaining rings",
      "Custom components",
    ],
    cta: "Discuss OEM Requirements",
  },
  {
    slug: "solar",
    name: "Solar / Photovoltaic",
    headline: "Solar & Photovoltaic Fastening Solutions",
    description:
      "Mounting hardware and connection components for PV manufacturers, EPC contractors and installers.",
    products: [
      "PV bolts and nuts",
      "Pressure-block bolts",
      "Bracing components",
      "C-channel bolts",
      "Clamps",
      "Triangle connectors",
      "Tile hooks",
    ],
    cta: "Request Solar Fastener Quote",
  },
  {
    slug: "infrastructure",
    name: "Infrastructure",
    headline: "Infrastructure Fasteners",
    description: "Heavy fasteners and anchoring components for infrastructure projects.",
    products: ["Anchor bolts", "Heavy nuts", "Large-diameter custom bolts", "Threaded rods"],
    cta: "Submit Project RFQ",
  },
  {
    slug: "energy",
    name: "Energy",
    headline: "Industrial & Project Fasteners for Energy",
    description: "Fastening components for energy plants, equipment and project supply.",
    products: ["Stud bolts", "High-strength bolts", "Heavy nuts", "Custom bolts"],
    cta: "Submit Project RFQ",
  },
  {
    slug: "equipment-manufacturing",
    name: "Equipment Manufacturing",
    headline: "OEM & Drawing-Based Fasteners",
    description:
      "Repeat-supply fasteners for equipment, trailer, agricultural and heavy machinery producers.",
    products: ["Custom bolts", "Flange bolts", "Socket screws", "Weld nuts", "Pins"],
    cta: "Request OEM Quote",
  },
  {
    slug: "towers",
    name: "Towers",
    headline: "Tower Fastening Components",
    description: "Tower nuts and structural fastening components.",
    products: ["Tower nuts", "High-strength bolts", "Washers", "Anchor bolts"],
    cta: "Request Project Quote",
  },
  {
    slug: "heavy-duty",
    name: "Heavy-Duty Applications",
    headline: "Oversized & Special Fasteners",
    description:
      "Large-diameter and special fasteners for applications beyond standard fastener ranges.",
    products: ["Custom bolts M30 – M120", "Special-shaped bolts", "Hot-forged heavy nuts"],
    cta: "Request Large Bolt Quote",
  },
];

export const industries: Industry[] = industryDefinitions.map((industry) => ({ ...industry, products: ["Bolts", "Nuts", "Washers, Spring Washers & Special Washers"] }));

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);

export const buyerTypes = [
  "Distributor",
  "Wholesaler",
  "Importer",
  "Manufacturer",
  "Construction Company",
  "Steel Structure Company",
  "Solar Company",
  "EPC",
  "Engineering Company",
  "Project Buyer",
  "Other",
];

export const workflow = [
  { step: "01", title: "Requirement", text: "Product list, specification or application." },
  { step: "02", title: "Drawing / Sample", text: "Drawing, dimensions or physical sample." },
  { step: "03", title: "Technical Review", text: "Feasibility and specification check." },
  { step: "04", title: "Specification Confirmation", text: "Agreed technical definition." },
  { step: "05", title: "Commercial Quotation", text: "Pricing against confirmed specification." },
  { step: "06", title: "Production", text: "Manufacturing to the confirmed specification." },
  { step: "07", title: "Inspection", text: "Dimensional and visual inspection." },
  { step: "08", title: "Shipment", text: "Packing and export dispatch." },
];

export const faqs = [
  { q: "What fasteners do you supply?", a: "Stainless steel 304 / A2 bolts, nuts, washers and spring washers for distributors, manufacturers and project buyers." },
  {
    q: "How can I request pricing?",
    a: "Add products to your RFQ list and submit it, or send your product list directly through the Request Center.",
  },
  {
    q: "Can I upload a BOM?",
    a: "Yes. XLS, XLSX, CSV and PDF purchasing lists can be submitted instead of entering each item manually.",
  },
  {
    q: "Can I send a drawing?",
    a: "Yes. PDF, DWG, DXF, STEP/STP, JPG, PNG and XLSX files can be submitted with a custom fastener request.",
  },
  {
    q: "Do you work with distributors?",
    a: "Yes. Distributor and importer cooperation is handled through the distributor application.",
  },
  {
    q: "What information should I provide for an RFQ?",
    a: "Product type, diameter, length, thread, grade, material, surface treatment, standard or drawing, and quantity. Provide what you have — missing details are clarified during technical review.",
  },
];
