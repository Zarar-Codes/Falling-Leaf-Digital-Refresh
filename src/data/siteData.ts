export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  considerations: string[];
  ctaLabel: string;
  ctaTarget: string;
  enquiryType?: string;
  image: string;
  imageAlt: string;
}

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  id: string;
  location: string;
  region: 'Northern Beaches' | 'Northern Suburbs' | 'Eastern Suburbs';
  sector: 'Residential';
  featured?: boolean;
  layoutVariant: 'hero' | 'medium' | 'standard';
  heroImage: string;
  heroAlt: string;
  overview: string;
  contextNote: string;
  visibleElements: string[];
  serviceStages: string[];
  gallery: ProjectGalleryImage[];
}

export interface ProcessStage {
  index: number;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
  image: string;
  imageAlt: string;
  sceneSummary: string;
}

export interface MaterialElement {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const BUSINESS_INFO = {
  name: 'Falling Leaf Landscapes',
  contactName: 'Tom Nelson',
  phoneDisplay: '04 243 866 46',
  phoneHref: 'tel:+61424386646',
  email: 'tom@fallingleaf.com.au',
  websiteUrl: 'https://www.fallingleaf.com.au/',
  instagramUrl: 'https://www.instagram.com/fallingleaflandscapes/',
  instagramHandle: '@fallingleaflandscapes',
  serviceArea: 'Northern and Eastern suburbs of Sydney, NSW',
  experienceStatement: 'More than 15 years of experience',
} as const;

export const ASSETS = {
  hero: '/src/assets/images/hero_sydney_landscape_1795692526709.jpg',
  introCourtyard: '/src/assets/images/intro_courtyard_garden_1795692528189.jpg',
  consultationDesign: '/src/assets/images/service_consultation_design_1795692528913.jpg',
  constructionCraft: '/src/assets/images/service_construction_craft_1795692528961.jpg',
  gardenMaintenance: '/src/assets/images/service_maintenance_garden_1795692530877.jpg',
  balgowlahHeights: '/src/assets/images/project_balgowlah_heights_1795692531727.jpg',
  bilgola: '/src/assets/images/project_bilgola_coastal_1795692534303.jpg',
  newport: '/src/assets/images/project_newport_poolside_1795692534033.jpg',
  beecroft: '/src/assets/images/project_beecroft_estate_1795692534114.jpg',
  clontarf: '/src/assets/images/project_clontarf_terrace_1795692538146.jpg',
  clovelly: '/src/assets/images/project_clovelly_courtyard_1795692535731.jpg',
  materialsDetail: '/src/assets/images/materials_stone_timber_water_1795692538073.jpg',
} as const;

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'consultation',
    number: '01',
    title: 'Consultation',
    subtitle: 'Understanding the site and the people who use it',
    summary:
      'Every project starts on site. We walk the property with you to understand how the outdoor space needs to function day to day, how it connects with the architecture, and what level of ongoing care suits your routine.',
    considerations: [
      'Your vision and intended use of the outdoor space',
      'Family, entertaining and recreational requirements',
      'Swimming pool integration where relevant',
      'Site accessibility, levels and practical circulation',
      'Long-term garden maintenance considerations',
    ],
    ctaLabel: 'Discuss Your Project',
    ctaTarget: '#contact',
    enquiryType: 'Landscape consultation',
    image: ASSETS.introCourtyard,
    imageAlt:
      'Contemporary Sydney residential courtyard with sandstone retaining walls, limestone stepping pavers and coastal foliage',
  },
  {
    id: 'design',
    number: '02',
    title: 'Landscape Design',
    subtitle: 'From site insights to a considered concept plan',
    summary:
      'Once we understand your requirements, preferred character, budget and intended use of the garden, we discuss layout and material options in detail. Following this discussion, we prepare a clear proposal outlining the fee to develop your concept plan.',
    considerations: [
      'Spatial layout aligned with lifestyle and site orientation',
      'Coordinated selection of stone, timber, water and plants',
      'Material options explored against practical budget parameters',
      'Clear fee proposal prepared prior to concept plan development',
    ],
    ctaLabel: 'Explore the Design Process',
    ctaTarget: '#process',
    enquiryType: 'Landscape design',
    image: ASSETS.consultationDesign,
    imageAlt:
      'Landscape design studio worktable displaying sandstone and limestone samples, Australian hardwood timber blocks, foliage sprigs and botanical sketches',
  },
  {
    id: 'construction',
    number: '03',
    title: 'Landscape Construction',
    subtitle: 'Built with technical discipline and clear communication',
    summary:
      'Translating a concept into an enduring outdoor environment demands careful coordination. Our team brings together project managers, horticulturalists and landscape construction specialists to manage every stage with close attention to detail.',
    considerations: [
      'Dedicated project management from groundwork to handover',
      'Precision stone masonry, paving and structural timber work',
      'Horticultural oversight across soil preparation and planting',
      'Consistent communication throughout construction',
    ],
    ctaLabel: 'View Completed Projects',
    ctaTarget: '#projects',
    enquiryType: 'Landscape construction',
    image: ASSETS.constructionCraft,
    imageAlt:
      'Residential landscape construction showing precision-laid honed limestone paving, natural sandstone retaining walls and hardwood timber decking',
  },
  {
    id: 'maintenance',
    number: '04',
    title: 'Garden Maintenance',
    subtitle: 'Supporting the landscape as it matures',
    summary:
      'A landscape is living architecture. Ongoing horticultural care protects the original design intent, encourages healthy establishment and keeps planting, surfaces and garden structures looking their best through every season.',
    considerations: [
      'Seasonal horticultural care tailored to established gardens',
      'Pruning, shaping and soil health to preserve design structure',
      'Long-term presentation for residential and commercial sites',
      'Continuity between construction and ongoing garden stewardship',
    ],
    ctaLabel: 'Discuss Maintenance',
    ctaTarget: '#contact',
    enquiryType: 'Garden maintenance',
    image: ASSETS.gardenMaintenance,
    imageAlt:
      'Established Australian residential garden with neatly trimmed coastal hedging, ornamental grasses and a sandstone pathway in morning light',
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'balgowlah-heights',
    location: 'Balgowlah Heights',
    region: 'Northern Beaches',
    sector: 'Residential',
    featured: true,
    layoutVariant: 'hero',
    heroImage: ASSETS.balgowlahHeights,
    heroAlt:
      'Terraced residential garden study for Balgowlah Heights featuring sandstone retaining walls, a swimming pool with limestone coping, timber decking and layered coastal planting',
    overview:
      'A residential portfolio location in Balgowlah Heights on Sydney’s Northern Beaches, reflecting Falling Leaf Landscapes’ work across terraced outdoor spaces, poolside surrounds and coastal residential planting.',
    contextNote:
      'Balgowlah Heights is a verified portfolio location from Falling Leaf Landscapes. Illustrative architectural photography is shown in this redesign concept; private client briefs, dimensions and original archive photographs are confirmed directly with the studio.',
    visibleElements: [
      'Multi-level sandstone retaining walls managing changes in elevation',
      'Integrated lap pool with honed limestone coping',
      'Elevated hardwood timber entertaining deck',
      'Layered coastal planting softening architectural edges',
    ],
    serviceStages: ['Site Consultation', 'Landscape Design', 'Landscape Construction'],
    gallery: [
      {
        src: ASSETS.balgowlahHeights,
        alt: 'Terraced poolside landscape study representing Balgowlah Heights coastal elevation',
        caption: 'Terraced stone levels linking elevated timber entertaining decks with poolside living.',
      },
      {
        src: ASSETS.constructionCraft,
        alt: 'Precision limestone paving and dry-stacked sandstone construction detail',
        caption: 'Masonry, paving and timber detailing executed for coastal durability.',
      },
      {
        src: ASSETS.materialsDetail,
        alt: 'Close-up junction of honed limestone, weathered hardwood timber, water and sage foliage',
        caption: 'Material junctions balancing natural stone, timber, water and planting.',
      },
    ],
  },
  {
    id: 'bilgola',
    location: 'Bilgola',
    region: 'Northern Beaches',
    sector: 'Residential',
    layoutVariant: 'medium',
    heroImage: ASSETS.bilgola,
    heroAlt:
      'Sloping coastal garden study for Bilgola featuring sandstone boulder terraces, timber steps and native coastal planting',
    overview:
      'A Northern Beaches residential portfolio location in Bilgola, illustrating how natural stone terracing, hardwood steps and resilient coastal planting respond to sloping coastal topography.',
    contextNote:
      'Bilgola is a verified portfolio location from Falling Leaf Landscapes. Specific site dimensions and private client details are intentionally omitted where not publicly published.',
    visibleElements: [
      'Natural sandstone walling following the slope of the block',
      'Broad timber walkway and steps for practical site circulation',
      'Hardy coastal native planting suited to sea breezes',
    ],
    serviceStages: ['Site Consultation', 'Landscape Construction', 'Garden Maintenance'],
    gallery: [
      {
        src: ASSETS.bilgola,
        alt: 'Sloping coastal timber steps and sandstone terracing in Bilgola',
        caption: 'Timber circulation paths and stone retaining terraces set within coastal bushland.',
      },
      {
        src: ASSETS.gardenMaintenance,
        alt: 'Established native hedging and ornamental grasses bordering a stone path',
        caption: 'Ongoing horticultural care guiding mature coastal planting.',
      },
    ],
  },
  {
    id: 'newport',
    location: 'Newport',
    region: 'Northern Beaches',
    sector: 'Residential',
    layoutVariant: 'medium',
    heroImage: ASSETS.newport,
    heroAlt:
      'Contemporary poolside entertaining garden study for Newport featuring a timber pergola, limestone paving and integrated outdoor seating',
    overview:
      'A Northern Beaches residential portfolio location in Newport, highlighting cohesive outdoor entertaining areas where timber shade structures, stone terraces and swimming pools work as one space.',
    contextNote:
      'Newport is a verified portfolio location from Falling Leaf Landscapes. No unverified client specifications or project durations are stated.',
    visibleElements: [
      'Hardwood timber pergola framing the outdoor dining zone',
      'Large-format limestone paving around the pool perimeter',
      'Built-in architectural seating and coastal border planting',
    ],
    serviceStages: ['Site Consultation', 'Landscape Design', 'Landscape Construction'],
    gallery: [
      {
        src: ASSETS.newport,
        alt: 'Timber pergola and limestone poolside terrace for Newport coastal living',
        caption: 'Outdoor dining shelter and poolside circulation resolved in natural timber and stone.',
      },
      {
        src: ASSETS.hero,
        alt: 'Wide architectural view of a coastal residential pool, pergola and layered garden',
        caption: 'Integrated indoor-outdoor sightlines designed for everyday coastal living.',
      },
    ],
  },
  {
    id: 'beecroft',
    location: 'Beecroft',
    region: 'Northern Suburbs',
    sector: 'Residential',
    layoutVariant: 'standard',
    heroImage: ASSETS.beecroft,
    heroAlt:
      'Leafy Northern Suburbs residential garden study for Beecroft with stone pathways, timber-edged garden beds and mature canopy trees',
    overview:
      'A Northern Suburbs residential portfolio location in Beecroft, showcasing shaded garden pathways, structured bed edging and layered planting beneath established tree canopies.',
    contextNote:
      'Beecroft is a verified portfolio location from Falling Leaf Landscapes. Presented factually without invented client narratives.',
    visibleElements: [
      'Natural stone pathways curving gently through garden beds',
      'Timber retaining edges defining planted borders',
      'Layered shade-tolerant foliage complementing mature eucalypts',
    ],
    serviceStages: ['Landscape Design', 'Landscape Construction', 'Garden Maintenance'],
    gallery: [
      {
        src: ASSETS.beecroft,
        alt: 'Meandering stone pathway bordered by timber edging and lush shade planting in Beecroft',
        caption: 'Calm circulation paths integrated respectfully around mature canopy trees.',
      },
      {
        src: ASSETS.gardenMaintenance,
        alt: 'Maintained garden pathway lined with structured hedges and grasses',
        caption: 'Structured planting maintained for enduring clarity across the seasons.',
      },
    ],
  },
  {
    id: 'clontarf',
    location: 'Clontarf',
    region: 'Northern Beaches',
    sector: 'Residential',
    layoutVariant: 'standard',
    heroImage: ASSETS.clontarf,
    heroAlt:
      'Tiered harbourside residential garden study for Clontarf with sandstone retaining walls, horizontal hardwood timber screening and path lighting',
    overview:
      'A harbourside residential portfolio location in Clontarf, demonstrating disciplined level changes using dry-stacked stone walls, warm timber screening and architectural coastal planting.',
    contextNote:
      'Clontarf is a verified portfolio location from Falling Leaf Landscapes. Project specifics are shared directly upon enquiry.',
    visibleElements: [
      'Dry-stacked sandstone retaining walls shaping stepped garden terraces',
      'Horizontal hardwood timber screens providing privacy and warmth',
      'Discreet architectural path bollards and sculptural coastal foliage',
    ],
    serviceStages: ['Site Consultation', 'Landscape Design', 'Landscape Construction'],
    gallery: [
      {
        src: ASSETS.clontarf,
        alt: 'Stepped sandstone terraces and horizontal timber screening overlooking the water in Clontarf',
        caption: 'Stepped terraces resolving sloping harbourside terrain into usable garden zones.',
      },
      {
        src: ASSETS.introCourtyard,
        alt: 'Dry-stacked sandstone garden walls and limestone stepping stones',
        caption: 'Tactile natural stone walls paired with clean geometric stepping pavers.',
      },
    ],
  },
  {
    id: 'clovelly',
    location: 'Clovelly',
    region: 'Eastern Suburbs',
    sector: 'Residential',
    layoutVariant: 'standard',
    heroImage: ASSETS.clovelly,
    heroAlt:
      'Eastern Suburbs coastal courtyard garden study for Clovelly with honed limestone paving, stone spillway water feature and custom timber bench seating',
    overview:
      'An Eastern Suburbs residential portfolio location in Clovelly, demonstrating how compact coastal courtyards achieve generosity through honed stone, bespoke timber seating and the quiet movement of water.',
    contextNote:
      'Clovelly is a verified portfolio location from Falling Leaf Landscapes. Visual framing reflects Eastern Suburbs coastal courtyard design principles without fabricating client claims.',
    visibleElements: [
      'Honed warm limestone paving expanding visual flow from interior rooms',
      'Integrated stone spillway water feature providing movement and calm',
      'Built-in timber bench seating framed by layered coastal foliage',
    ],
    serviceStages: ['Site Consultation', 'Landscape Design', 'Landscape Construction', 'Garden Maintenance'],
    gallery: [
      {
        src: ASSETS.clovelly,
        alt: 'Coastal courtyard garden with limestone paving, timber bench seating and stone water spillway in Clovelly',
        caption: 'Compact Eastern Suburbs courtyard balancing stone, timber, water and greenery.',
      },
      {
        src: ASSETS.materialsDetail,
        alt: 'Architectural detail of limestone, timber slats, water basin and foliage',
        caption: 'Close attention to transitions between hard surfaces, water and soft planting.',
      },
    ],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: 0,
    number: '01',
    title: 'Understand',
    subtitle: 'Onsite consultation and site assessment',
    description:
      'We begin on site, listening carefully to how you live and how you want the outdoor space to work. We assess existing levels, aspect, access, architecture and practical maintenance preferences before drawing a single line.',
    focusPoints: [
      'Current site conditions, aspect and elevation changes',
      'Lifestyle, entertaining and family recreation needs',
      'Pool integration, accessibility and ongoing care expectations',
    ],
    image: ASSETS.introCourtyard,
    imageAlt: 'Residential courtyard architecture evaluated for levels, circulation and sunlight',
    sceneSummary: '3D Model: Existing terraced sandstone site contours, orientation datum and boundary assessment.',
  },
  {
    index: 1,
    number: '02',
    title: 'Envision',
    subtitle: 'Design direction and concept planning',
    description:
      'With a clear understanding of your brief, style and budget, we explore layout possibilities, material palettes and planting character together. We then present a transparent proposal for preparing a full concept plan.',
    focusPoints: [
      'Spatial zoning for outdoor living, circulation and planting',
      'Coordinated options across stone, timber, water and foliage',
      'Proposal outlining the concept plan fee before design proceeds',
    ],
    image: ASSETS.consultationDesign,
    imageAlt: 'Studio table with natural stone, timber swatches and botanical concept drawings',
    sceneSummary: '3D Model: Spatial terrace planes, lap pool geometry and timber structure massing.',
  },
  {
    index: 2,
    number: '03',
    title: 'Create',
    subtitle: 'Managed landscape construction',
    description:
      'Our project managers, landscape construction specialists and horticulturalists bring the approved design into physical form—coordinating groundwork, masonry, timber structures, paving, water features and soil preparation with close attention to detail.',
    focusPoints: [
      'Structured project management and clear client communication',
      'Structural stonework, paving, decks, pergolas and pool surrounds',
      'Careful finish detailing across every edge and junction',
    ],
    image: ASSETS.constructionCraft,
    imageAlt: 'Landscape construction craftsmanship featuring limestone paving, sandstone walls and hardwood decking',
    sceneSummary: '3D Model: Completed sandstone walling, spotted gum pergola joinery, limestone coping and architectural lighting.',
  },
  {
    index: 3,
    number: '04',
    title: 'Grow',
    subtitle: 'Ongoing horticultural care and maturity',
    description:
      'Once planted, a garden continues to evolve. Through scheduled garden maintenance, our horticulturalists nurture establishment, refine plant form and preserve the clarity of the original landscape design over time.',
    focusPoints: [
      'Horticultural care supporting healthy plant establishment',
      'Seasonal pruning, feeding and garden presentation',
      'Long-term stewardship of residential and commercial landscapes',
    ],
    image: ASSETS.gardenMaintenance,
    imageAlt: 'Mature, neatly maintained Sydney residential garden with clipped hedging and ornamental grasses',
    sceneSummary: '3D Model: Established multi-layered coastal planting, sculptural canopy trees and settled living courtyard.',
  },
];

export const MATERIAL_ELEMENTS: MaterialElement[] = [
  {
    id: 'stone',
    name: 'Stone',
    role: 'Structure & permanence',
    description:
      'From dry-stacked Sydney sandstone retaining walls to honed limestone paving and pool coping, natural stone anchors level changes and establishes a grounded architectural base.',
    image: ASSETS.constructionCraft,
    imageAlt: 'Natural sandstone retaining wall beside large-format honed limestone paving slabs',
  },
  {
    id: 'timber',
    name: 'Timber',
    role: 'Warmth & shelter',
    description:
      'Australian hardwood decks, pergolas, privacy screens and custom bench seating introduce warmth, tactile grain and dappled shade across entertaining and transitional spaces.',
    image: ASSETS.newport,
    imageAlt: 'Architectural hardwood timber pergola shading a limestone outdoor dining area',
  },
  {
    id: 'water',
    name: 'Water',
    role: 'Calm & reflection',
    description:
      'Whether integrating a swimming pool into a terraced block or placing a quiet stone spillway within a courtyard, water brings light, reflection and a composed sensory rhythm.',
    image: ASSETS.clovelly,
    imageAlt: 'Stone spillway water feature cascading into a quiet courtyard basin',
  },
  {
    id: 'plants',
    name: 'Plants',
    role: 'Softness & season',
    description:
      'Layered coastal and architectural foliage softens hard structural lines, frames views and shifts subtly through the seasons under informed horticultural selection and care.',
    image: ASSETS.gardenMaintenance,
    imageAlt: 'Layered native hedging, ornamental grasses and tree canopies bordering a stone garden path',
  },
];

export const WHY_FALLING_LEAF = [
  {
    number: '01',
    title: 'More than 15 years of experience',
    description:
      'Over a decade and a half shaping residential and commercial outdoor spaces across Sydney’s Northern and Eastern suburbs.',
  },
  {
    number: '02',
    title: 'One team from consultation to care',
    description:
      'Consultation, landscape design, construction and ongoing garden maintenance sit under one roof, maintaining continuity from the first conversation through long-term maturity.',
  },
  {
    number: '03',
    title: 'Multidisciplinary specialists',
    description:
      'Projects are delivered by project managers, horticulturalists and landscape construction specialists working together rather than disconnected trades.',
  },
  {
    number: '04',
    title: 'Residential and commercial capability',
    description:
      'Experienced across private coastal gardens, inner-suburban courtyards and commercial landscape environments requiring dependable execution.',
  },
  {
    number: '05',
    title: 'Clear communication and construction detail',
    description:
      'Straightforward guidance at every decision point paired with disciplined attention to material junctions, levels and horticultural preparation.',
  },
];

export const ENQUIRY_PROJECT_TYPES = [
  'Landscape consultation',
  'Landscape design',
  'Landscape construction',
  'Garden maintenance',
  'Residential project',
  'Commercial project',
  'Other',
] as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const;
