export const projectsData = [
  {
    id: "01",
    slug: "london-townhouse",
    title: "LONDON TOWNHOUSE",
    category: "RESIDENTIAL",
    location: "London, UK",
    area: "3,200 SQ.FT",
    style: "Warm Minimalism",
    scope: "Full Interior Design",
    projectType: "Private Residence",
    tagline: "Quiet luxury, thoughtfully composed.",
    isConceptProject: true,
    cardImage: "/project-01-london.jpg",
    heroImage: "/project-01-london.jpg",
    overview: "A warm, contemporary townhouse designed around natural light, tactile materials and effortless everyday living. Nestled in a historic neighborhood, the residence balances classical architectural proportions with restrained minimalist joinery.",
    brief: {
      summary: "The goal was to create a sophisticated yet comfortable home that feels timeless rather than overly styled, bringing natural light deep into the floor plate.",
      requirements: [
        "Comfortable family living",
        "Better natural-light flow",
        "Bespoke storage joinery",
        "Warm neutral palette",
        "Entertaining areas",
        "Calm private spaces"
      ]
    },
    designConcept: {
      summary: "Natural oak, soft stone, linen textures and warm architectural lighting come together to create a restrained but inviting interior.",
      materials: ["NATURAL OAK", "TRAVERTINE", "LINEN", "BRASS", "PLASTER"]
    },
    rooms: [
      {
        id: "living-room",
        title: "LIVING ROOM",
        image: "/project-01-london.jpg",
        designIntent: "Create a calm social space with comfortable proportions and a strong visual connection to the garden.",
        keyElements: [
          "Custom low-profile sectional",
          "Sculptural dark wood coffee table",
          "Natural oak wall panelling",
          "Layered warm architectural lighting",
          "Textured neutral wool rug"
        ],
        description: "Double-height ceilings and tall arched windows anchor the formal lounge, framed by custom linen drapery and soft travertine finishes."
      },
      {
        id: "dining-room",
        title: "DINING ROOM",
        image: "/after-interior.jpg",
        designIntent: "Establish an intimate evening dining experience with dark oak craftsmanship and brass accents.",
        keyElements: [
          "Bespoke 10-seater oak dining table",
          "Hand-carved dining chairs in bouclé",
          "Linear brass pendant light fixture",
          "Integrated wine showcase cabinetry"
        ],
        description: "Tactile materials invite guests to gather around a central dining piece framed by subtle architectural niches."
      },
      {
        id: "master-bedroom",
        title: "MASTER BEDROOM",
        image: "/project-03-ny.jpg",
        designIntent: "Design a sanctuary devoted to rest and acoustic stillness using acoustic plaster and soft textiles.",
        keyElements: [
          "Custom upholstered headboard wall",
          "Fluted oak nightstands",
          "Concealed walk-in wardrobe joinery",
          "Dimmable ambient cove lighting"
        ],
        description: "Soft tone-on-tone neutrals insulate the bedroom from urban noise, establishing a sanctuary of quiet luxury."
      },
      {
        id: "kitchen",
        title: "KITCHEN",
        image: "/before-interior.jpg",
        designIntent: "Seamlessly integrate cooking functionality behind minimalist pocket doors.",
        keyElements: [
          "Honed travertine kitchen island",
          "Fluted cabinetry with integrated handles",
          "Gaggenau concealed appliances",
          "Architectural spotlighting"
        ],
        description: "Monolithic stone surfaces anchor the open-plan culinary zone, balancing high utility with architectural purity."
      }
    ],
    beforeAfter: {
      beforeImage: "/before-interior.jpg",
      afterImage: "/after-interior.jpg",
      caption: "Living Room Transformation — Traditional Layout to Warm Minimalist Lounge"
    },
    gallery: [
      { url: "/project-01-london.jpg", caption: "Formal Lounge & Double Height Arched Window" },
      { url: "/after-interior.jpg", caption: "Dining Room & Custom Architectural Joinery" },
      { url: "/project-03-ny.jpg", caption: "Master Suite Sanctuary" },
      { url: "/before-interior.jpg", caption: "Culinary Island & Travertine Detailing" }
    ],
    metrics: {
      sqft: "3,200",
      spaces: "14",
      weeks: "18",
      residence: "01"
    },
    process: [
      { step: "01", title: "DISCOVER", desc: "Understanding lifestyle, architecture and requirements." },
      { step: "02", title: "CONCEPT", desc: "Mood, materials and spatial direction." },
      { step: "03", title: "DEVELOP", desc: "Furniture, lighting, finishes and detailing." },
      { step: "04", title: "DELIVER", desc: "Installation, styling and final presentation." }
    ]
  },
  {
    id: "02",
    slug: "dubai-penthouse",
    title: "DUBAI PENTHOUSE",
    category: "RESIDENTIAL",
    location: "Dubai, UAE",
    area: "4,800 SQ.FT",
    style: "Contemporary Luxury",
    scope: "Full Interior Architecture & Styling",
    projectType: "Skyline Suite",
    tagline: "Elevated penthouse living with panoramic skyline views.",
    isConceptProject: true,
    cardImage: "/project-02-dubai.jpg",
    heroImage: "/project-02-dubai.jpg",
    overview: "Perched high above the city, this penthouse penthouse combines floor-to-ceiling glass facades with bespoke bronze details, Italian marble, and organic curved silhouettes.",
    brief: {
      summary: "Create a spectacular high-altitude residence designed for international entertaining while preserving quiet private zones.",
      requirements: [
        "Panoramic skyline framing",
        "Grand entertaining lounge",
        "Private outdoor terrace lounge",
        "Custom bronze joinery",
        "Smart lighting automation",
        "Primary wellness spa suite"
      ]
    },
    designConcept: {
      summary: "Sleek metallic accents, soft cream velvets, dark walnut and sculptural ceiling light installations create an opulent yet restrained haven.",
      materials: ["CALACATTA MARBLE", "SMOKED OAK", "BRONZE", "VELVET", "VENETIAN PLASTER"]
    },
    rooms: [
      {
        id: "living-room",
        title: "LIVING ROOM",
        image: "/project-02-dubai.jpg",
        designIntent: "Frame the iconic skyline while providing generous curved seating for gatherings.",
        keyElements: [
          "Custom curved cream sectional",
          "Halo LED ceiling installation",
          "Low-profile round walnut coffee table",
          "Full-height sheer motorized curtains"
        ],
        description: "An expansive open plan surrounded by floor-to-ceiling glazing overlooking the skyline."
      },
      {
        id: "primary-suite",
        title: "PRIMARY SUITE",
        image: "/project-04-singapore.jpg",
        designIntent: "Blend 5-star hotel luxury with warm personal comfort and integrated dressing rooms.",
        keyElements: [
          "Silk wall coverings",
          "Custom king platform bed",
          "Integrated onyx bar fixture",
          "En-suite marble bathroom with freestanding bath"
        ],
        description: "A private retreat featuring panoramic sunset views and acoustic leather wall panels."
      },
      {
        id: "terrace",
        title: "OUTDOOR TERRACE",
        image: "/after-interior.jpg",
        designIntent: "Extend indoor living onto a private outdoor deck equipped for evening sunset lounge sessions.",
        keyElements: [
          "Weatherproof teak lounge furniture",
          "Bioethanol fire feature",
          "Sub-tropical container gardens",
          "Ambient deck lighting"
        ],
        description: "Seamless indoor-outdoor flow designed for year-round entertaining under the desert sky."
      }
    ],
    beforeAfter: {
      beforeImage: "/before-interior.jpg",
      afterImage: "/project-02-dubai.jpg",
      caption: "Skyline Lounge — Raw Shell to Contemporary Luxury Suite"
    },
    gallery: [
      { url: "/project-02-dubai.jpg", caption: "Main Skyline Lounge & Halo Light Sculpture" },
      { url: "/project-04-singapore.jpg", caption: "Primary Suite Sanctuary" },
      { url: "/after-interior.jpg", caption: "Terrace Deck & Fire Feature" }
    ],
    metrics: {
      sqft: "4,800",
      spaces: "18",
      weeks: "22",
      residence: "01"
    },
    process: [
      { step: "01", title: "DISCOVER", desc: "Understanding lifestyle, architecture and requirements." },
      { step: "02", title: "CONCEPT", desc: "Mood, materials and spatial direction." },
      { step: "03", title: "DEVELOP", desc: "Furniture, lighting, finishes and detailing." },
      { step: "04", title: "DELIVER", desc: "Installation, styling and final presentation." }
    ]
  },
  {
    id: "03",
    slug: "new-york-residence",
    title: "NEW YORK RESIDENCE",
    category: "RESIDENTIAL",
    location: "New York, USA",
    area: "2,900 SQ.FT",
    style: "Modern Urban Minimalism",
    scope: "Full Interior Design",
    projectType: "Urban Loft",
    tagline: "Refined urban minimalism above Manhattan.",
    isConceptProject: true,
    cardImage: "/project-03-ny.jpg",
    heroImage: "/project-03-ny.jpg",
    overview: "A sophisticated high-floor Manhattan apartment featuring warm rust accents, organic curved upholstery, and polished concrete and oak floors.",
    brief: {
      summary: "Transform an urban apartment into a gallery-like sanctuary that balances art display with tactile residential warmth.",
      requirements: [
        "Gallery-grade art lighting",
        "Acoustic noise isolation",
        "Integrated home office study",
        "Custom cognac leather lounge chairs",
        "Warm minimalist kitchen"
      ]
    },
    designConcept: {
      summary: "Cognac velvet, brushed nickel, micro-cement walls and warm architectural downlighting.",
      materials: ["MICRO-CEMENT", "COGNAC LEATHER", "BRUSHED NICKEL", "WALNUT", "MOHAIR"]
    },
    rooms: [
      {
        id: "living-room",
        title: "LIVING ROOM",
        image: "/project-03-ny.jpg",
        designIntent: "Harmonize architectural warmth with floor-to-ceiling Manhattan views.",
        keyElements: [
          "Curved off-white sectional",
          "Cognac velvet accent chair",
          "Minimalist arched floor lamp",
          "Low circular wood coffee table"
        ],
        description: "Carefully proportioned furniture encourages conversation while letting city light flood the interior."
      },
      {
        id: "study",
        title: "HOME STUDY",
        image: "/project-01-london.jpg",
        designIntent: "Provide a quiet environment for creative work with floor-to-ceiling book shelving.",
        keyElements: [
          "Bespoke walnut desk",
          "Acoustic felt wall inserts",
          "Integrated LED shelf accenting",
          "Ergonomic leather executive chair"
        ],
        description: "Functionality meets understated elegance in this private executive space."
      }
    ],
    beforeAfter: {
      beforeImage: "/before-interior.jpg",
      afterImage: "/project-03-ny.jpg",
      caption: "Living Space — Standard Developer Finish to Curated Urban Residence"
    },
    gallery: [
      { url: "/project-03-ny.jpg", caption: "Main Living Space & Cognac Chair Accent" },
      { url: "/project-01-london.jpg", caption: "Executive Study Joinery" }
    ],
    metrics: {
      sqft: "2,900",
      spaces: "12",
      weeks: "16",
      residence: "01"
    },
    process: [
      { step: "01", title: "DISCOVER", desc: "Understanding lifestyle, architecture and requirements." },
      { step: "02", title: "CONCEPT", desc: "Mood, materials and spatial direction." },
      { step: "03", title: "DEVELOP", desc: "Furniture, lighting, finishes and detailing." },
      { step: "04", title: "DELIVER", desc: "Installation, styling and final presentation." }
    ]
  },
  {
    id: "04",
    slug: "singapore-apartment",
    title: "SINGAPORE APARTMENT",
    category: "RESIDENTIAL",
    location: "Singapore",
    area: "2,600 SQ.FT",
    style: "Warm Tropical Minimalism",
    scope: "Full Interior Design & Landscape Integration",
    projectType: "Tropical Residence",
    tagline: "Warm tropical sanctuary blending indoor & outdoor living.",
    isConceptProject: true,
    cardImage: "/project-04-singapore.jpg",
    heroImage: "/project-04-singapore.jpg",
    overview: "Designed for tropical living, this garden apartment features natural rattan, solid teak joinery, ceiling fans, and lush balcony landscaping.",
    brief: {
      summary: "Embrace tropical biophilic design principles to foster passive cooling, natural ventilation, and green views from every room.",
      requirements: [
        "Indoor-outdoor garden integration",
        "Natural ventilation design",
        "Teak wood craftsmanship",
        "Woven cane & rattan accents",
        "Shaded balcony lounge"
      ]
    },
    designConcept: {
      summary: "Solid teak, woven rattan, natural linen, slate stone, and tropical indoor flora.",
      materials: ["TEAK WOOD", "RATTAN & CANE", "SLATE STONE", "NATURAL LINEN", "BIOPHILIC FLORA"]
    },
    rooms: [
      {
        id: "living-room",
        title: "LIVING ROOM",
        image: "/project-04-worli.png",
        designIntent: "Connect the primary lounge directly to the lush balcony garden.",
        keyElements: [
          "Low sofa in natural linen",
          "Teak wood lounge chairs",
          "Woven rattan ceiling fan",
          "Large sliding glass balcony doors"
        ],
        description: "Natural breezes and tropical light permeate the living area, framed by handcrafted teak joinery."
      },
      {
        id: "balcony-lounge",
        title: "BALCONY GARDEN",
        image: "/after-interior.jpg",
        designIntent: "Create a serene outdoor retreat surrounded by tropical foliage.",
        keyElements: [
          "Teak outdoor lounge chairs",
          "Integrated planters with monstera and palms",
          "Natural stone decking",
          "Soft ambient lanterns"
        ],
        description: "A private green oasis offering respite from urban density."
      }
    ],
    beforeAfter: {
      beforeImage: "/before-interior.jpg",
      afterImage: "/project-04-worli.png",
      caption: "Garden Lounge — Standard Apartment to Biophilic Tropical Haven"
    },
    gallery: [
      { url: "/project-04-worli.png", caption: "Tropical Living Room & Balcony View" },
      { url: "/after-interior.jpg", caption: "Balcony Garden Oasis" }
    ],
    metrics: {
      sqft: "2,600",
      spaces: "10",
      weeks: "14",
      residence: "01"
    },
    process: [
      { step: "01", title: "DISCOVER", desc: "Understanding lifestyle, architecture and requirements." },
      { step: "02", title: "CONCEPT", desc: "Mood, materials and spatial direction." },
      { step: "03", title: "DEVELOP", desc: "Furniture, lighting, finishes and detailing." },
      { step: "04", title: "DELIVER", desc: "Installation, styling and final presentation." }
    ]
  }
];

export function getProjectBySlug(slug) {
  return projectsData.find((p) => p.slug === slug);
}
