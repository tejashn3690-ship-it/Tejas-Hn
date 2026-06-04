import { Project, Service, TeamMember, Testimonial, BlogPost, Material } from "./types";

export const SERVICES_DATA: Service[] = [
  {
    id: "residential",
    title: "Residential Interior Design",
    icon: "Home",
    description: "Bespoke spatial design for high-end homes and estates, focusing on flow, bespoke cabinetry, and tailored visual harmony.",
    features: ["Custom layout planning", "Mood boards & styling", "Ergonomic designs"]
  },
  {
    id: "bedroom",
    title: "Luxury Bedroom Design",
    icon: "Bed",
    description: "Private sanctuaries combining upholstered acoustic panelling, customizable soft gold accent lighting, and walk-in dressing suites.",
    features: ["Intelligent mood lighting", "Acoustic headboards", "Built-in vanity tables"]
  },
  {
    id: "kitchen",
    title: "Modular Kitchen Design",
    icon: "ChefHat",
    description: "Culinary spaces balancing German engineering hardware with Italian beige marble and modern hidden chimney extraction systems.",
    features: ["Soft-close blum hardware", "Hidden pantry cupboards", "Calacatta gold islands"]
  },
  {
    id: "living",
    title: "Living Room Design",
    icon: "FlameKindling",
    description: "Grand reception spaces anchored by fluted wood panels, imported stone media walls, and statement lounge seating.",
    features: ["Stone feature block integration", "Recessed warm LED arrays", "Curated furniture pairing"]
  },
  {
    id: "wardrobe",
    title: "Wardrobe Design",
    icon: "FolderGit2",
    description: "Premium glass front wardrobes with internal sensored lighting, leather drawer lining, and built-in safe compartments.",
    features: ["LED strip profile drawers", "Tinted reflective glass fronts", "Premium velvet watch-winders"]
  },
  {
    id: "bathroom",
    title: "Bathroom Design",
    icon: "Bath",
    description: "Spa-like environments completed with rain showers, floating raw quartz counters, and smart de-misting vanity mirrors.",
    features: ["Wall-hung concealed wash systems", "Thermostatic shower fixtures", "Natural teak duckboards"]
  },
  {
    id: "commercial",
    title: "Commercial Interiors",
    icon: "Building2",
    description: "Immersive retail, lounge, and showroom environments created to define and project your identity with unforgettable luxury.",
    features: ["Signature statement entrances", "Optimized guest pathways", "High-durability finish material selection"]
  },
  {
    id: "office",
    title: "Office Interiors",
    icon: "Briefcase",
    description: "Sophisticated corporate and executive offices engineered for dynamic focus, featuring customized acoustic grids and ergonomic desks.",
    features: ["Noise-insulated boardrooms", "Acoustic timber ceilings", "Flexible meeting lounges"]
  },
  {
    id: "space-planning",
    title: "Space Planning",
    icon: "Layers",
    description: "Aesthetic mathematical zoning to maximize ceiling height visual extension, natural breeze flow, and light distribution.",
    features: ["Full CAD layout drafts", "Sight-line calculations", "Dynamic footprint simulation"]
  },
  {
    id: "turnkey",
    title: "Turnkey Interior Solutions",
    icon: "KeyRound",
    description: "From structural shell to absolute final visual staging. We handle material procurement, craft execution, and strict quality control.",
    features: ["On-site daily structural supervision", "Single point-of-contact ease", "Zero budget overrun guarantee"]
  },
  {
    id: "architecture",
    title: "Architecture & Construction Consultation",
    icon: "Compass",
    description: "Complete blueprint design, structural engineering calculations, local elevation planning, and green energy compliance.",
    features: ["Elevation modeling", "Solar orientation layout", "Foundation and beam plans"]
  },
  {
    id: "custom-furniture",
    title: "Custom Furniture Design",
    icon: "Armchair",
    description: "Tailored luxury furniture crafted from single-source matured teak, custom brass castings, and premium upholstery fabrics.",
    features: ["Teak and rosewood selections", "Brushed metal brass inlays", "Made-to-order sizing"]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-1",
    title: "The Ivory Oak Manor",
    category: "villas",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    beforeImage: "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=1200&q=80",
    description: "A bespoke residential architecture and interior transformation for a high-profile villa in Vijay Nagar, Mysuru. Featuring a seamless transition between natural wooden ceilings and absolute ivory white walls.",
    location: "Vijay Nagar, Mysuru",
    year: "2025",
    size: "6,500 Sq.Ft",
    durationString: "6 Months",
    highlights: ["Imported Portuguese Marble Flooring", "Duplex glass facade with automated soft gold curtains", "Fully customized walk-in dressing wardrobe suites"],
    walkthrough3D: "https://assets.mixkit.co/videos/preview/mixkit-indoor-shot-of-a-luxurious-modern-room-42861-large.mp4"
  },
  {
    id: "proj-2",
    title: "Warm Minimalist Living",
    category: "living",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80",
    beforeImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    description: "A cozy living space designed to frame the Mysuru twilight sun. We incorporated recessed gold lighting profiles behind premium fluted charcoal wall panels to create depth.",
    location: "Gokulam, Mysuru",
    year: "2024",
    size: "2,200 Sq.Ft",
    durationString: "3 Months",
    highlights: ["Fluted teak wood panels", "Inbuilt concealed home cinema setup", "Premium velvet-finish fabrics"],
    walkthrough3D: "https://assets.mixkit.co/videos/preview/mixkit-luxury-modern-home-living-room-with-cozy-furniture-41584-large.mp4"
  },
  {
    id: "proj-3",
    title: "Teak & Brass Culinary Studio",
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    beforeImage: "https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&w=1200&q=80",
    description: "An elite modular kitchen setup customized with matured Mysuru Teak wood drawer fronts, brushed matte brass handles, and automated under-cabinet task lighting profiles.",
    location: "Siddhartha Layout, Mysuru",
    year: "2025",
    size: "450 Sq.Ft",
    durationString: "45 Days",
    highlights: ["Concealed silent hoods", "Matured Teak wood facing", "Beige Marble countertop styling"],
    walkthrough3D: ""
  },
  {
    id: "proj-4",
    title: "The Obsidian Executive Suite",
    category: "office",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    description: "A premium corporate environment for a design agency head office in Mysuru, featuring full glass partitioning, charcoal styling accents, and custom meeting sound insulation.",
    location: "Hebbal Industrial Area, Mysuru",
    year: "2024",
    size: "3,800 Sq.Ft",
    durationString: "4 Months",
    highlights: ["Dual-layered acoustic wall paneling", "Floating black glass conference desks", "Custom gold lighting grids"],
    walkthrough3D: ""
  },
  {
    id: "proj-5",
    title: "Serene Teakwood Sanctuary Bedroom",
    category: "bedroom",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    beforeImage: "https://images.unsplash.com/photo-1617103996702-96ff29b1f46d?auto=format&fit=crop&w=1200&q=80",
    description: "This bedroom features custom floating oak platform nightstands integrated with textured stone background panels, accent gold lamps, and fully touchless automated switches.",
    location: "JP Nagar, Mysuru",
    year: "2025",
    size: "650 Sq.Ft",
    durationString: "30 Days",
    highlights: ["Integrated floating bedside consoles", "Touchless remote lighting nodes", "Wool-mohair floor rugs"],
    walkthrough3D: ""
  },
  {
    id: "proj-6",
    title: "Modern Glasshouse Villa",
    category: "villas",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    description: "An expansive architectural villa utilizing solar glass layout alignment, premium steel girder framing, and massive double-volume heights celebrating Mysuru landscape vistas.",
    location: "Chamundi Hill foothills, Mysuru",
    year: "2025",
    size: "8,500 Sq.Ft",
    durationString: "12 Months",
    highlights: ["Double-volume glass architectural layout", "Passive solar natural cooling alignment", "Outdoor timber pool deck floor panels"],
    walkthrough3D: ""
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Vikram Shenoy",
    role: "Principal Architect & Founder",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    bio: "With over 15 years designing luxury edifices in Milan, Mumbai, and Mysuru. Vikram believes architecture and site-level integration must compose a visual poetry of raw elements like matured wood and stone."
  },
  {
    name: "Ananya Hegde",
    role: "Lead Interior Architect",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    bio: "Specialize in turnkey residential design, bespoke lighting choreography, and premium modular layouts. Ananya focuses on selecting sustainable textured linens, clean marbles, and ergonomic flow blueprints."
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. Rajesh Gowda",
    location: "Vijay Nagar, Mysuru",
    projectType: "Luxury 5bhk Villa",
    rating: 5,
    text: "Atelier completely revolutionized the structural flow of our family home. The final styling has this beautiful resort-like calm. Their attention to timber quality, marble joins, and gold accenting lighting is absolute perfection. Five-star expertise!",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "test-2",
    name: "Meera & Siddharth Nair",
    location: "Gokulam, Mysuru",
    projectType: "Contemporary Duplex Penthouse",
    rating: 5,
    text: "Turnkey delivery with Atelier was stress-free! Ananya helped us curate every slab of Calacatta gold marble, and the execution team didn't miss a single drawer detail. The cost estimator was exactly on-point.",
    image: "https://images.unsplash.com/photo-1554784790-33c0c997f7c3?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "test-3",
    name: "Pranav Chandrasekhar",
    location: "Hebbal, Mysuru",
    projectType: "Creative Tech Workspace",
    rating: 5,
    text: "We wanted an office space in Mysore that coordinates creative focus with raw acoustic styling. The obsidian glass and acoustic wood panels have dramatically elevated staff morale and left client visitors deeply impressed.",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Luxury Interior Trends: Warm Elegance & Soft Gold Lighting",
    excerpt: "Discover how high-end architects are transitioning away from cold clinical stark white palettes, and embracing warm teak paneling, ivory walls, and accent gold lines.",
    content: "When designing executive spaces and luxury villas, our priority is always to evoke emotional calm. For years, minimalist design was dominated by cold grey concrete and highly clinical stark white surfaces. However, in 2026, we are witnessing a powerful shift toward warm elegance. This is achieved by combining three core elements: natural matured seasoned wood, warm beige Turkish marble, and soft gold recessed profile LED lights. Let's delve into how you can introduce this palette into your residence without cluttering your spatial layouts...",
    date: "May 18, 2026",
    category: "Interior Design Trends",
    readTime: "5 Min Read",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=600&q=80",
    tags: ["Luxury Living", "Gold Lighting", "Warm Minimalism"]
  },
  {
    id: "blog-2",
    title: "Space Saving Ideas for Contemporary Indian Kitchens",
    excerpt: "Sleek hidden appliance storage, magic corner drawers, and ceiling-height pantries that double your functional kitchen area without expanding your physical boundaries.",
    content: "With space dynamic values escalating in urban neighborhoods like Gokulam and Vijay Nagar, maximizing kitchen layouts is a critical necessity. Modern luxury is defined not by how much you display, but by what you elegantly conceal. Sleek touch-open cabinets containing hidden espresso makers, motorized spice shelves that slide smoothly into island countertops at a wave of your hand, and heavy-duty tandem drawers which make bulky cookware feel weightless are the hallmarks of an Atelier premium kitchen...",
    date: "April 02, 2026",
    category: "Kitchen Design Guides",
    readTime: "4 Min Read",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80",
    tags: ["Modular Kitchen", "Space Optimization", "Mysore Homes"]
  },
  {
    id: "blog-3",
    title: "Architecture Tips: Designing Residences for Natural Wind flow",
    excerpt: "How to position your villa's windows and atrium heights using traditional solar-wind patterns to enjoy passive ventilation all summer long.",
    content: "Mysuru is blessed with fabulous weather during a large part of the year. When starting a custom architectural build, we study solar orientation. By positioning higher atriums towards the North-Eastern air entry channels and incorporating ventilation grills and double-volume ceiling corridors, we can induce a natural chimney siphon effect. This keeps your home breezy and naturally climate-regulated, significantly decreasing the visual and energy dependency on climate control systems...",
    date: "Mar 10, 2026",
    category: "Architecture Tips",
    readTime: "6 Min Read",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80",
    tags: ["Passive Cooling", "Villa Eco Design", "Mysore Architecture"]
  }
];

export const MATERIALS_DATABASE: Material[] = [
  {
    id: "mat-1",
    name: "Acoustic Fluted Seasoned Teakwood",
    category: "woods",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=400&q=80",
    description: "Premium matured timber selected from eco-certified sustainably grown plantations. Designed as fluted profiles that absorb ambient reverb inside tall high-ceilinged rooms.",
    priceLevel: "Luxury",
    properties: ["Warm hue grain structure", "High density sound resistance", "Natural insect repelling teak oil"]
  },
  {
    id: "mat-2",
    name: "Beige Royal Diana Marble",
    category: "marbles",
    image: "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=400&q=80",
    description: "Imported marble with premium calcite veins. Polished with fine crystal sealant for a mirror gloss reflecting premium gold ceiling lights gracefully.",
    priceLevel: "Luxury",
    properties: ["Vein-matched slab installation", "Highly resistant to mild household stains", "Mirror flat gloss reflection"]
  },
  {
    id: "mat-3",
    name: "Anodized Soft Gold Aluminum Profile",
    category: "metals",
    image: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=400&q=80",
    description: "Ultra-sleek profile with a micro-sandblasted gold texture. Houses specialized warm LED strips to generate shadowless light.",
    priceLevel: "Elite",
    properties: ["Never fades or corrodes", "Diffused surface for glare-free lighting", "Precision snap-joint mounting"]
  },
  {
    id: "mat-4",
    name: "Belgian Textured Linen Weave",
    category: "textiles",
    image: "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?auto=format&fit=crop&w=400&q=80",
    description: "Breathable textured upholstery cloth. Woven with double-thread heavy hemp threads for exceptional hand feel on high-end sofas and custom headboards.",
    priceLevel: "Premium",
    properties: ["Hypoallergenic weave", "Extreme rub resistance (Martindale: 50,000+)", "Elegant warm cream and stone tones"]
  },
  {
    id: "mat-5",
    name: "Matured Indian Rosewood (Sissoo)",
    category: "woods",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80",
    description: "Highly precious local hardwood famous for deep black-violet striping patterns. Perfect for creating timeless custom heritage furniture heirlooms.",
    priceLevel: "Luxury",
    properties: ["Exquisite dark heavy grains", "Extremely durable structural integrity", "Sourced from registered Mysuru government yards"]
  },
  {
    id: "mat-6",
    name: "Calacatta Oro Quartzite Slab",
    category: "marbles",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=400&q=80",
    description: "Architectural stone blending crisp white background with dramatic ochre and grey veins. Slabs are selected at the yards specifically to align fluid lines perfectly.",
    priceLevel: "Luxury",
    properties: ["Dramatic thick elegant patterns", "Harder than conventional granite", "Completely acid and heat resilient"]
  }
];

export const COST_ESTIMATOR_ROOMS = {
  living: {
    name: "Grand Living Room",
    baseArea: 350, // sq ft
    items: [
      { name: "Premium Flooring & Slab Polish", premium: 180, elite: 320, luxury: 580 }, // per sq ft
      { name: "Fluted Wood/Stone Accent Panelling", premium: 45000, elite: 90000, luxury: 180000 }, // lump sum
      { name: "Concealed Soft Gold Profiling & Luminaire", premium: 25000, elite: 48000, luxury: 85000 },
      { name: "Custom Sofa Upholstery & Furniture Sets", premium: 95000, elite: 180000, luxury: 350000 },
      { name: "Painting, Wall Treatments & Wallpapers", premium: 20000, elite: 40000, luxury: 75000 }
    ]
  },
  bedroom: {
    name: "Master Suite Sanctuary",
    baseArea: 220,
    items: [
      { name: "King Size Custom Bed with Acoustic Headboard", premium: 65000, elite: 110000, luxury: 220000 },
      { name: "Floor to Ceiling Glass-Front Intelligent Wardrobe", premium: 85000, elite: 150000, luxury: 320000 },
      { name: "Sophisticated False Ceiling & LED Warm Profiles", premium: 18000, elite: 32000, luxury: 60000 },
      { name: "Premium Carpet Flooring or Teak Parquet", premium: 25000, elite: 55000, luxury: 110000 },
      { name: "Double-layered Blackout Curtains with Motorization", premium: 15000, elite: 32000, luxury: 70000 }
    ]
  },
  kitchen: {
    name: "German-hardware Modular Kitchen",
    baseArea: 150,
    items: [
      { name: "Soft-Close Drawer Hardware & Overhead Units", premium: 130000, elite: 240000, luxury: 450000 },
      { name: "Quartz/Granite Counter, Backsplash & Seamless sink", premium: 45000, elite: 90000, luxury: 175000 },
      { name: "Concealed Chimney, Cooktop & Premium Appliances", premium: 60000, elite: 125000, luxury: 250000 },
      { name: "Pull-out Tall Unit Pantry & Custom Wicker Baskets", premium: 35000, elite: 65000, luxury: 120000 },
      { name: "Warm LED Profile task-lighting & Sensors", premium: 12000, elite: 22000, luxury: 45000 }
    ]
  }
};
