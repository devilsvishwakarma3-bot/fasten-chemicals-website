import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Search,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowUp,
  ArrowRight,
  CheckCircle2,
  Layers,
  Building2,
  Calculator,
  MessageCircle,
  ZoomIn,
  FileText,
  Factory,
  Globe,
  Send,
  Info,
  Download,
  SlidersHorizontal,
  Users,
  Briefcase,
  LayoutGrid,
  Star,
  Ruler,
  BadgeCheck,
  Navigation,
  Scale,
  Play,
  Wrench,
  Cookie,
  Lock,
  ClipboardCheck,
  Droplets,
  Shield,
  Hammer,
  Sparkles,
  Grid,
  Package,
  HelpCircle,
  BookOpen
} from 'lucide-react';

// ============================================================================
// SITEWIDE CONTACT & WHATSAPP HELPERS (SEO & AEO CONTENT v1)
// ============================================================================
const HELPLINE_TEL = '+919319596807';
const HELPLINE_DISPLAY = '+91 93195 96807';
const COMPANY_EMAIL = 'info@fastenchemicals.com';
const getWhatsAppUrl = (message) =>
  `https://wa.me/919319596807?text=${encodeURIComponent(message)}`;

// ============================================================================
// SHARED 5-STEP APPLICATION BLOCK FOR ADHESIVES (SEO & AEO CONTENT v1 — 12.1)
// ============================================================================
const ADHESIVE_HOW_TO_APPLY = [
  'Prepare the surface: it must be clean, sound, dry and free of dust, oil and loose material.',
  'Mix the powder with clean water in the ratio printed on the bag (as per TDS). Stir to a smooth, lump-free paste and let it rest as the TDS directs.',
  'Spread the adhesive with the flat side of a notched trowel, then comb it with the notched side. Spread only as much as you can tile within the open time (TDS).',
  'Press each tile firmly with a slight twist so there are no hollow spots. For large tiles, also butter the back of the tile.',
  'Keep joints clean. Grout after the adhesive has set, as stated in the TDS.'
];

const WHY_FASTEN_PRODUCT_LINE =
  'Made at Fasten Chemicals’ own factories in Sonipat, Haryana and Behror, Rajasthan, and supported by a technical team that helps you choose and apply the right product.';

// ============================================================================
// FASTEN CHEMICALS 14-PRODUCT CATALOG (SECTIONS 4 & 12 — SEO & AEO CONTENT v1)
// ============================================================================
const PRODUCTS = [
  {
    id: '1x-power-tile-adhesive',
    url: '/products/tile-and-stone-adhesives/1x-power-tile-adhesive/',
    name: '1X Power Tile Adhesive',
    h1: '1X Power Tile Adhesive for Ceramic, Terracotta and Quarry Tiles',
    powerCode: '1X',
    tagline: 'POWER ECOFLOOR',
    grade: 'Ceramic & Quarry Grade',
    isStandard: '20 kg Bag • Walls & Floors',
    category: 'Tile & Stone Adhesives',
    packSize: '20 kg',
    packOptions: ['20 kg Bag'],
    colour: 'As per TDS',
    suitabilityTag: 'Indoor Walls & Floors',
    color: '#db2777',
    imagePath: '1x.jpg',
    quickAnswer:
      'Fasten 1X Power is a cement-based tile adhesive for ceramic, terracotta and quarry tiles of standard sizes. It gives a strong, lasting bond, is easy to apply and comes in a 20 kg bag.',
    description:
      'Fasten 1X Power is a cement-based tile adhesive for ceramic, terracotta and quarry tiles of standard sizes. It gives a strong, lasting bond, is easy to apply and comes in a 20 kg bag.',
    overview:
      'If you are fixing everyday ceramic tiles in a bathroom, kitchen or living room, 1X Power is the straightforward choice. Mix it with water, spread it in a thin bed, and press the tiles in place for a firm hold that lasts.',
    bestFor: 'Ceramic, terracotta and quarry tiles on walls and floors.',
    keyBenefits: [
      'Strong bond for ceramic, terracotta and quarry tiles',
      'Easy to mix and apply, with less skill and labour than a thick cement bed',
      'Suitable for standard tile sizes in homes and small projects',
      'Thin-bed application saves material and time'
    ],
    howToApply: ADHESIVE_HOW_TO_APPLY,
    techSpecs: [
      { label: 'Pack Size', value: '20 kg' },
      { label: 'Best For', value: 'Ceramic, terracotta and quarry tiles' },
      { label: 'Colour', value: 'Refer to Product TDS' },
      { label: 'Water Ratio', value: 'As printed on bag / TDS' },
      { label: 'Open Time & Pot Life', value: 'As per Product TDS' },
      { label: 'Coverage per Bag', value: 'As per Product TDS (depends on trowel notch)' },
      { label: 'Standard Classification', value: 'Refer to Product TDS' }
    ],
    relatedIds: [
      '2x-power-vitrified-tile-adhesive',
      '4x-power-tile-and-stone-adhesive',
      'fasten-tile-grout'
    ],
    faqs: [
      {
        q: 'What is 1X Power adhesive used for?',
        a: 'It is used to fix ceramic, terracotta and quarry tiles on walls and floors.'
      },
      {
        q: 'Do I need to soak ceramic tiles before using adhesive?',
        a: 'Follow the TDS. Polymer-modified adhesives are designed for a thin bed and normally do not need the soaking that old cement methods used.'
      },
      {
        q: 'Can I use 1X Power for vitrified tiles?',
        a: 'Use a product whose TDS lists vitrified tiles, such as 2X, 4X or 6X. Ask our experts if unsure.'
      }
    ]
  },
  {
    id: '2x-power-vitrified-tile-adhesive',
    url: '/products/tile-and-stone-adhesives/2x-power-vitrified-tile-adhesive/',
    name: '2X Power Vitrified Tile Adhesive',
    h1: '2X Power Vitrified Tile and Natural Stone Adhesive',
    powerCode: '2X',
    tagline: 'POWER VITRIFIED',
    grade: 'Vitrified & Stone • Grey',
    isStandard: '20 kg Bag • Grey',
    category: 'Tile & Stone Adhesives',
    packSize: '20 kg',
    packOptions: ['20 kg Bag'],
    colour: 'Grey',
    suitabilityTag: 'Vitrified & Natural Stone',
    color: '#ea580c',
    imagePath: '2x vitrified.jpg',
    quickAnswer:
      'Fasten 2X Power is a grey adhesive made for vitrified tiles and natural stone flooring. It works on walls and floors and blends neatly with stone and darker tiles. It comes in a 20 kg bag.',
    description:
      'Fasten 2X Power is a grey adhesive made for vitrified tiles and natural stone flooring. It works on walls and floors and blends neatly with stone and darker tiles.',
    overview:
      'Vitrified tiles are dense and do not absorb water, so they need a polymer-modified adhesive rather than plain cement. 2X Power is built for this job and for natural stone floors, giving a firm, even bond.',
    bestFor: 'Vitrified tile and natural stone flooring and walls.',
    keyBenefits: [
      'Made specifically for vitrified tiles and natural stone flooring',
      'Grey colour that blends with stone and darker tiles',
      'Works on both walls and floors',
      'Thin-bed application with a notched trowel'
    ],
    howToApply: ADHESIVE_HOW_TO_APPLY,
    techSpecs: [
      { label: 'Pack Size', value: '20 kg' },
      { label: 'Colour', value: 'Grey' },
      { label: 'Best For', value: 'Vitrified tiles, natural stone floors & walls' },
      { label: 'Water Ratio', value: 'As printed on bag / TDS' },
      { label: 'Open Time & Pot Life', value: 'As per Product TDS' },
      { label: 'Coverage per Bag', value: 'As per Product TDS' },
      { label: 'Classification', value: 'Refer to Product TDS' }
    ],
    relatedIds: [
      '2x-power-vitrified-wall-and-floor-tile-adhesive',
      '4x-power-tile-and-stone-adhesive',
      '2-component-epoxy-tile-grout'
    ],
    faqs: [
      {
        q: 'Which Fasten adhesive is best for vitrified tiles?',
        a: '2X Power is made for vitrified tiles and natural stone flooring. 4X Power and 6X Power are other options depending on location and stone type.'
      },
      {
        q: 'Why do vitrified tiles need adhesive instead of cement?',
        a: 'Vitrified tiles hardly absorb water, so cement cannot grip them well. A polymer-modified adhesive bonds to the dense surface.'
      },
      {
        q: 'Can I use grey adhesive under light stone or tiles?',
        a: 'Grey can show through thin, light or translucent material. For white or light stone, ask our experts or consider a white adhesive such as 4X Power Maxxlite.'
      }
    ]
  },
  {
    id: '2x-power-vitrified-wall-and-floor-tile-adhesive',
    url: '/products/tile-and-stone-adhesives/2x-power-vitrified-wall-and-floor-tile-adhesive/',
    name: '2X Power Vitrified Wall and Floor Tile Adhesive',
    h1: '2X Power Vitrified Wall and Floor Tile Adhesive (Grey, 20 kg)',
    powerCode: '2X',
    tagline: 'WALL & FLOOR C2TE',
    grade: 'Type 2T (C2TE)',
    isStandard: 'Type 2T (C2TE) • Interior',
    category: 'Tile & Stone Adhesives',
    packSize: '20 kg',
    packOptions: ['20 kg Bag'],
    colour: 'Grey',
    suitabilityTag: 'Interior Walls & Floors',
    color: '#16a34a',
    imagePath: '2x_.jpg',
    quickAnswer:
      'This grey 20 kg adhesive is classified Type 2T (C2TE) and is made for fixing vitrified tiles on interior floors and walls.',
    description:
      'Grey 20 kg adhesive classified Type 2T (C2TE), made for fixing vitrified tiles on interior floors and walls in homes and offices.',
    overview:
      'For indoor vitrified tile work in living rooms, bedrooms, kitchens and offices, this adhesive gives a dependable bond on both floors and walls and carries a recognised Type 2T (C2TE) classification.',
    bestFor: 'Interior floors and walls only (vitrified tiles).',
    keyBenefits: [
      'Classified Type 2T (C2TE)',
      'For vitrified tiles on interior floors and walls',
      'Grey colour in a convenient 20 kg bag',
      'Reduced slip (T) and extended open time (E) for smooth indoor fixing'
    ],
    howToApply: ADHESIVE_HOW_TO_APPLY,
    techSpecs: [
      { label: 'Pack Size', value: '20 kg' },
      { label: 'Colour', value: 'Grey' },
      { label: 'Classification', value: 'Type 2T (C2TE)' },
      { label: 'Where to Use', value: 'Interior floors and walls only' },
      { label: 'Water Ratio', value: 'As printed on bag / TDS' },
      { label: 'Open Time & Pot Life', value: 'As per Product TDS' },
      { label: 'Coverage & Adhesion Strength', value: 'As per Product TDS' }
    ],
    relatedIds: [
      '2x-power-vitrified-tile-adhesive',
      '4x-power-maxxlite-tile-and-stone-adhesive',
      'fasten-tile-grout'
    ],
    faqs: [
      {
        q: 'What does C2TE mean?',
        a: 'It is a tile adhesive classification. C2 is an improved cementitious adhesive, T is reduced slip, and E is extended open time. Check the TDS for the standard it is tested to.'
      },
      {
        q: 'Can I use it outdoors?',
        a: 'This product is for interior floors and walls. For outdoor work, ask for the right product, such as 4X Power.'
      },
      {
        q: 'How is it different from the original 2X Power?',
        a: 'This one is a classified interior wall and floor grade. The original 2X covers vitrified tiles and natural stone flooring. Compare TDS before choosing.'
      }
    ]
  },
  {
    id: '3x-power-slurry-adhesive',
    url: '/products/tile-and-stone-adhesives/3x-power-slurry-adhesive/',
    name: '3X Power Slurry Adhesive',
    h1: '3X Power Slurry Adhesive: Strong Bond, Less Tile Noise',
    powerCode: '3X',
    tagline: 'POWER WET-BOND',
    grade: 'Slurry Adhesive',
    isStandard: '20 kg Bag • Low Tile Noise',
    category: 'Tile & Stone Adhesives',
    packSize: '20 kg',
    packOptions: ['20 kg Bag'],
    colour: 'Grey',
    suitabilityTag: 'Vibration & Slurry Laying',
    color: '#d97706',
    imagePath: '3x.jpg',
    quickAnswer:
      'Fasten 3X Power is a slurry adhesive that creates a strong bond to help reduce tile noise and keep tiles and stone secure in areas where vibration could loosen them. It comes in a 20 kg bag.',
    description:
      'Slurry adhesive that creates a strong bond to help reduce tile noise and keep tiles and stone secure in areas where vibration could loosen them.',
    overview:
      'Hollow-sounding or noisy tiles often come from gaps under the tile. 3X Power is formulated as a slurry to fill the space under the tile and bond it firmly, which helps steady the tile.',
    bestFor: 'Vibration-prone floors and walls, and where tile noise or hollow sound is a concern.',
    keyBenefits: [
      'Strong bond that helps reduce tile noise',
      'Helps keep tiles and stone secure in vibration-prone areas',
      'Slurry consistency for complete contact under the tile',
      'Supplied in a 20 kg pack'
    ],
    howToApply: ADHESIVE_HOW_TO_APPLY,
    techSpecs: [
      { label: 'Pack Size', value: '20 kg' },
      { label: 'Consistency', value: 'Flowable Slurry Adhesive' },
      { label: 'Where to Use', value: 'Vibration-prone floors & walls, wet-on-wet beds' },
      { label: 'Water Ratio & Pot Life', value: 'As printed on bag / TDS' },
      { label: 'Coverage & Suitable Tiles', value: 'As per Product TDS' }
    ],
    relatedIds: [
      '6x-power-natural-stone-and-granite-adhesive',
      '4x-power-tile-and-stone-adhesive',
      '2x-power-vitrified-tile-adhesive'
    ],
    faqs: [
      {
        q: 'Why do my tiles sound hollow?',
        a: 'Hollow sound means there is a gap under the tile. Full adhesive contact prevents it.'
      },
      {
        q: 'What is a slurry adhesive?',
        a: 'A slurry adhesive is mixed to a flowing paste that fills the space beneath the tile, giving more complete contact.'
      },
      {
        q: 'Does 3X Power fix tiles that are already loose?',
        a: 'No adhesive fixes loose tiles unless they are re-laid. Remove the tile, clean the base and fix it again. Ask our experts for guidance.'
      }
    ]
  },
  {
    id: '4x-power-tile-and-stone-adhesive',
    url: '/products/tile-and-stone-adhesives/4x-power-tile-and-stone-adhesive/',
    name: '4X Power Tile and Stone Adhesive',
    h1: '4X Power Polymer-Modified Thin-Set Adhesive for Tiles, Mosaics and Stone',
    powerCode: '4X',
    tagline: 'POWER MAXXGRIP',
    grade: 'Indoor & Outdoor Thin-Set',
    isStandard: '20 kg Bag • Tiles, Mosaics & Stone',
    category: 'Tile & Stone Adhesives',
    packSize: '20 kg',
    packOptions: ['20 kg Bag'],
    colour: 'As per TDS',
    suitabilityTag: 'Indoor & Outdoor • Walls & Floors',
    color: '#5b21b6',
    imagePath: '4x.jpg',
    quickAnswer:
      'Fasten 4X Power is an advanced polymer-modified thin-set adhesive for tiles, mosaics and stone. It bonds strongly and flexibly on walls and floors, indoors and outdoors, and comes in a 20 kg bag.',
    description:
      'Advanced polymer-modified thin-set adhesive for tiles, mosaics and stone. Bonds strongly and flexibly on walls and floors, indoors and outdoors.',
    overview:
      'When one adhesive has to handle different tiles, different surfaces and indoor and outdoor jobs, 4X Power is the versatile choice. Its polymer modification gives a strong yet flexible bond.',
    bestFor: 'Tiles, mosaics and stone on vertical and horizontal surfaces, indoors and outdoors.',
    keyBenefits: [
      'Polymer-modified for a strong, flexible bond',
      'Suitable for tiles, mosaics and stone',
      'Works on vertical and horizontal surfaces',
      'Suitable for both indoor and outdoor installations'
    ],
    howToApply: ADHESIVE_HOW_TO_APPLY,
    techSpecs: [
      { label: 'Pack Size', value: '20 kg' },
      { label: 'Best For', value: 'Tiles, mosaics and stone (walls & floors)' },
      { label: 'Suitability', value: 'Indoor and outdoor use' },
      { label: 'Colour', value: 'Refer to Product TDS' },
      { label: 'Water Ratio, Open Time & Pot Life', value: 'As printed on bag / TDS' },
      { label: 'Coverage & Classification', value: 'As per Product TDS' }
    ],
    relatedIds: [
      '4x-power-maxxlite-tile-and-stone-adhesive',
      '2x-power-vitrified-tile-adhesive',
      '2-component-epoxy-tile-grout'
    ],
    faqs: [
      {
        q: 'What is a polymer-modified thin-set adhesive?',
        a: 'It is a cement-based adhesive with added polymers that improve grip and flexibility, applied in a thin layer.'
      },
      {
        q: 'Is 4X Power good for outdoor tiles?',
        a: 'Its description lists outdoor installations. Prepare the surface well and follow the TDS for outdoor limits.'
      },
      {
        q: 'Can I use it for mosaics?',
        a: 'Yes, it is described as suitable for tiles, mosaics and stones.'
      }
    ]
  },
  {
    id: '4x-power-maxxlite-tile-and-stone-adhesive',
    url: '/products/tile-and-stone-adhesives/4x-power-maxxlite-tile-and-stone-adhesive/',
    name: '4X Power Maxxlite Tile and Stone Adhesive (White)',
    h1: '4X Power Maxxlite White Tile and Stone Adhesive (20 kg)',
    powerCode: '4X',
    tagline: 'POWER MAXXLITE S1',
    grade: 'Type 3T S1 (C2TE S1)',
    isStandard: 'Type 3T S1 (C2TE S1) • White',
    category: 'Tile & Stone Adhesives',
    packSize: '20 kg',
    packOptions: ['20 kg Bag'],
    colour: 'White',
    suitabilityTag: 'Light Stone & Deformable S1',
    color: '#78350f',
    imagePath: '4x maxxilite.jpg',
    quickAnswer:
      'Fasten 4X Power Maxxlite is a white tile and stone adhesive classified Type 3T S1 (C2TE S1), in a 20 kg bag.',
    description:
      'White deformable tile and stone adhesive classified Type 3T S1 (C2TE S1), specially suited for light-coloured tiles, marble and stone.',
    overview:
      'A white adhesive keeps the colour of light tiles and stone true, and the S1 class means a deformable adhesive that copes with some movement.',
    bestFor: 'Light-coloured tiles and natural stone requiring a white S1 deformable adhesive.',
    keyBenefits: [
      'White colour for light-coloured tiles and stone',
      'Classified Type 3T S1 (C2TE S1)',
      'S1 deformable grade for better movement tolerance',
      'Prevents dark grey bleed-through under light marble or translucent tiles'
    ],
    howToApply: ADHESIVE_HOW_TO_APPLY,
    techSpecs: [
      { label: 'Pack Size', value: '20 kg' },
      { label: 'Colour', value: 'White' },
      { label: 'Classification', value: 'Type 3T S1 (C2TE S1)' },
      { label: 'Deformability', value: 'S1 Deformable Grade' },
      { label: 'Where to Use & Limits', value: 'Confirm indoor/outdoor limits in Product TDS' },
      { label: 'Water Ratio & Coverage', value: 'As printed on bag / TDS' }
    ],
    relatedIds: [
      '4x-power-tile-and-stone-adhesive',
      '6x-power-natural-stone-and-granite-adhesive',
      '2-component-epoxy-tile-grout'
    ],
    faqs: [
      {
        q: 'Why choose white adhesive?',
        a: 'White adhesive does not show through light or translucent tiles and stone, so the finished colour stays clean.'
      },
      {
        q: 'What does S1 mean?',
        a: 'S1 is a deformable adhesive class that allows slight movement. See the TDS for the exact standard.'
      }
    ]
  },
  {
    id: '5x-power-block-fix-adhesive',
    url: '/products/tile-and-stone-adhesives/5x-power-block-fix-adhesive/',
    name: '5X Power Block-Fix Adhesive',
    h1: '5X Power Block-Fix Adhesive for AAC Blocks and Bricks',
    powerCode: '5X',
    tagline: 'POWER BLOCK JOINT',
    grade: 'Self-Curing Block Mortar',
    isStandard: '20 kg Bag • AAC Blocks & Bricks',
    category: 'Tile & Stone Adhesives',
    packSize: '20 kg',
    packOptions: ['20 kg Bag'],
    colour: 'Grey',
    suitabilityTag: 'AAC Blocks & Bricks',
    color: '#0284c7',
    imagePath: '5x.jpg',
    quickAnswer:
      'Fasten 5X Block-Fix is a self-curing cementitious mortar for laying aerated autoclaved concrete (AAC) blocks and bricks. It bonds strongly and does not need separate curing.',
    description:
      'Self-curing cementitious thin-bed mortar for laying aerated autoclaved concrete (AAC) blocks and bricks with a strong bond and no separate curing.',
    overview:
      'AAC blocks are light and precise, so they are laid with a thin bed of adhesive instead of thick sand-cement mortar. 5X Block-Fix is made for this, giving a strong joint and simple use.',
    bestFor: 'Aerated autoclaved concrete (AAC) block and brick masonry.',
    keyBenefits: [
      'Self-curing, so no separate water curing is needed',
      'Strong bond for AAC blocks and bricks',
      'Easy to use for fast, thin-joint structural masonry work',
      'Reduces mortar wastage compared to thick sand-cement beds'
    ],
    howToApply: [
      'Clean the AAC blocks or bricks so they are free from dust and loose particles.',
      'Mix 5X Power Block-Fix powder with clean water as specified on the bag/TDS to a smooth paste.',
      'Apply a thin, uniform bed onto the block surface using a notched block trowel.',
      'Place the next block firmly into position and align with a rubber mallet.',
      'No separate water curing is required after laying.'
    ],
    techSpecs: [
      { label: 'Pack Size', value: '20 kg' },
      { label: 'Best For', value: 'AAC blocks, CLC blocks and bricks' },
      { label: 'Curing Requirement', value: 'Self-curing (no separate curing needed)' },
      { label: 'Joint Thickness & Coverage', value: 'As per Product TDS' },
      { label: 'Water Ratio & Open Time', value: 'As printed on bag / TDS' }
    ],
    relatedIds: ['admixture-grout-hardener', '2x-power-vitrified-tile-adhesive'],
    faqs: [
      {
        q: 'What is AAC block adhesive?',
        a: 'It is a thin-bed mortar used in place of sand-cement mortar to join AAC blocks, giving thin joints and faster work.'
      },
      {
        q: 'Why is it self-curing?',
        a: 'It is formulated to hold the water it needs, so you do not need to keep the joints wet afterward.'
      },
      {
        q: 'Can I use 5X to fix tiles?',
        a: 'No. It is for block and brick masonry. Use 1X to 6X Power for tiles and stone.'
      }
    ]
  },
  {
    id: '6x-power-natural-stone-and-granite-adhesive',
    url: '/products/tile-and-stone-adhesives/6x-power-natural-stone-and-granite-adhesive/',
    name: '6X Power Natural Stone and Granite Adhesive',
    h1: '6X Power Adhesive for Natural Stone and Granite',
    powerCode: '6X',
    tagline: 'POWER MAXIFLAX S2',
    grade: 'Heavy Stone & High Vibration',
    isStandard: '20 kg Bag • Stone & Granite',
    category: 'Tile & Stone Adhesives',
    packSize: '20 kg',
    packOptions: ['20 kg Bag'],
    colour: 'As per TDS',
    suitabilityTag: 'Granite, Stone & High Vibration',
    color: '#1e1b4b',
    imagePath: '6x.jpg',
    quickAnswer:
      'Fasten 6X Power is made to secure tiles and natural stone such as granite, especially in areas with high vibration, with a strong, durable bond. It comes in a 20 kg bag.',
    description:
      'Heavy-duty adhesive engineered to secure tiles and natural stone such as granite in areas with high vibration, giving a strong, durable bond.',
    overview:
      'Stone is heavy and unforgiving. In busy or vibrating areas, 6X Power is designed to keep tiles and stone stable for the long term.',
    bestFor: 'Granite, heavy natural stone, and high-vibration areas.',
    keyBenefits: [
      'Strong, durable bond for natural stone and granite',
      'Suited to high-vibration areas and heavy footfall',
      'Helps keep heavy tiles and stone stable and intact',
      'Supplied in a 20 kg bag'
    ],
    howToApply: ADHESIVE_HOW_TO_APPLY,
    techSpecs: [
      { label: 'Pack Size', value: '20 kg' },
      { label: 'Best For', value: 'Natural stone, granite, high-vibration areas' },
      { label: 'Colour', value: 'Refer to Product TDS' },
      { label: 'Water Ratio & Coverage', value: 'As printed on bag / TDS' },
      { label: 'Stone Types & Thickness Limits', value: 'Check Product TDS' }
    ],
    relatedIds: [
      '3x-power-slurry-adhesive',
      'shine-care-tile-and-granite-cleaner',
      '2-component-epoxy-tile-grout'
    ],
    faqs: [
      {
        q: 'Which adhesive is best for granite?',
        a: '6X Power is made for natural stone and granite. Check the TDS for stone types and thickness limits.'
      },
      {
        q: 'Can adhesive stain natural stone?',
        a: 'Some stones can stain. Ask our experts about your stone before fixing, especially light marble.'
      }
    ]
  },
  {
    id: 'pua-superlastic-ultra',
    url: '/products/tile-and-stone-adhesives/pua-superlastic-ultra/',
    name: 'PUA Superlastic Ultra',
    h1: 'PUA Superlastic Ultra: Versatile Flexible Adhesive',
    powerCode: 'PUA',
    tagline: 'SUPERLASTIC ULTRA',
    grade: 'Multi-Surface Flexible',
    isStandard: '2 kg, 5 kg & 10 kg Packs',
    category: 'Tile & Stone Adhesives',
    packSize: '2, 5, 10 kg',
    packOptions: ['2 kg Pack', '5 kg Pack', '10 kg Pack'],
    colour: 'As per TDS',
    suitabilityTag: 'Wood, Steel, Glass & Multi-Surface',
    color: '#0f766e',
    imagePath: null,
    quickAnswer:
      'Fasten PUA Superlastic Ultra is a versatile, flexible adhesive for bonding a wide range of surfaces, available in 2 kg, 5 kg and 10 kg packs.',
    description:
      'Versatile, flexible adhesive for bonding a wide range of surfaces including demanding substrates, available in 2 kg, 5 kg and 10 kg packs.',
    overview:
      'Designed for demanding multi-surface installations where standard cementitious mortars cannot grip, PUA Superlastic Ultra provides high flexibility across small repairs and larger projects.',
    bestFor: 'Bonding a wide range of surfaces (wood, steel, glass and special substrates — confirm in TDS).',
    keyBenefits: [
      'Flexible bond for challenging and non-traditional surfaces',
      'Bonds a wide range of surfaces',
      'Available in 2 kg, 5 kg and 10 kg pack sizes for small repairs and larger jobs'
    ],
    howToApply: [
      'Ensure all bonding surfaces are clean, dry, and free of oil, rust, or loose coatings.',
      'Mix components strictly in the ratio specified in the Product TDS.',
      'Apply evenly with the recommended notched trowel within working time.',
      'Press tile or panel firmly into place to achieve complete contact.',
      'Allow full cure as stated in the TDS before subjecting to load or moisture.'
    ],
    techSpecs: [
      { label: 'Pack Sizes', value: '2 kg, 5 kg and 10 kg' },
      { label: 'Surfaces Bonded', value: 'Refer to Product TDS for complete substrate list' },
      { label: 'Cure Time & Coverage', value: 'As per Product TDS' },
      { label: 'Indoor & Outdoor Use', value: 'Confirm limits in Product TDS' }
    ],
    relatedIds: [
      '4x-power-tile-and-stone-adhesive',
      '6x-power-natural-stone-and-granite-adhesive'
    ],
    faqs: [
      {
        q: 'What can I bond with PUA Superlastic Ultra?',
        a: 'It is described as a versatile adhesive for a wide range of surfaces. Check the TDS for the list.'
      },
      {
        q: 'Which pack should I buy?',
        a: 'Use 2 kg for small jobs, 5 kg for medium, and 10 kg for larger areas.'
      }
    ]
  },
  {
    id: 'fasten-tile-grout',
    url: '/products/grouts-and-joint-fillers/fasten-tile-grout/',
    name: 'Fasten Tile Grout',
    h1: 'Fasten Tile Grout: Premium Coloured Joint Filler',
    powerCode: 'GROUT',
    tagline: 'COLOURED TILE GROUT',
    grade: 'Coloured Powder Grout',
    isStandard: '1 kg Pack • Many Colours',
    category: 'Epoxy & Grouts',
    packSize: '1 kg',
    packOptions: ['1 kg Pack'],
    colour: 'Many colours',
    suitabilityTag: 'Homes & Commercial Tile Joints',
    color: '#047857',
    imagePath: null,
    quickAnswer:
      'Fasten Tile Grout is a premium powder blend that fills the gaps between tiles and gives a neat, attractive, reliable finish. It is available in many colours in a 1 kg pack.',
    description:
      'Premium cement-based powder blend that fills the gaps between tiles and gives a neat, attractive, reliable finish in many colours.',
    overview:
      'Clean, well-filled joints protect tile edges and complete the look of any floor or wall. Fasten Tile Grout mixes smoothly and is offered in matching and contrasting shades.',
    bestFor: 'Filling tile joints in homes and commercial projects.',
    keyBenefits: [
      'Fills joints for a clean, finished look',
      'Choose a matching shade or a contrast colour',
      'Easy to mix and apply',
      'Suitable for homes and commercial projects'
    ],
    howToApply: [
      'Wait until the tile adhesive has set (as stated in the adhesive TDS) and clean out tile joints.',
      'Mix Fasten Tile Grout powder with clean water (or Admixture Grout Hardener) as per TDS.',
      'Press the grout diagonally into the joints using a rubber grout float.',
      'Wipe excess grout from the tile face with a damp sponge before it dries.',
      'Buff clean with a dry cloth once joints have firmed up.'
    ],
    techSpecs: [
      { label: 'Pack Size', value: '1 kg' },
      { label: 'Colours', value: 'Available in many colours (see shade card / TDS)' },
      { label: 'Joint Width Range', value: 'As per Product TDS' },
      { label: 'Water Ratio & Coverage', value: 'As per Product TDS' },
      { label: 'Grouting Time After Fixing', value: 'After adhesive sets (check adhesive TDS)' }
    ],
    relatedIds: ['2-component-epoxy-tile-grout', 'admixture-grout-hardener', 'shine-care-tile-and-granite-cleaner'],
    faqs: [
      {
        q: 'How long should I wait before grouting?',
        a: 'Wait until the adhesive has set, as stated in the adhesive TDS.'
      },
      {
        q: 'Should I choose matching or contrasting grout?',
        a: 'A matching shade looks subtle and seamless; a contrast colour makes the tile pattern stand out.'
      },
      {
        q: 'Cement grout or epoxy grout?',
        a: 'Cement grout suits dry living areas. Epoxy grout is better for wet areas and where stains are a concern.'
      }
    ]
  },
  {
    id: '2-component-epoxy-tile-grout',
    url: '/products/grouts-and-joint-fillers/2-component-epoxy-tile-grout/',
    name: '2-Component Epoxy Tile Grout',
    h1: '2-Component Epoxy Tile Grout: Water- and Stain-Resistant',
    powerCode: 'EPOX',
    tagline: '2C EPOXY GROUT',
    grade: 'Water & Stain Resistant',
    isStandard: '1 kg & 5 kg Packs • Wet Areas',
    category: 'Epoxy & Grouts',
    packSize: '1 kg & 5 kg',
    packOptions: ['1 kg Pack', '5 kg Pack'],
    colour: 'Many colours',
    suitabilityTag: 'Bathrooms, Kitchens & Wet Areas',
    color: '#b45309',
    imagePath: null,
    quickAnswer:
      'Fasten Epoxy is a two-part grout that fills the gaps between tiles and cures into a strong, water-resistant, stain-resistant finish. It suits bathrooms, kitchens and other wet or high-use areas and comes in 1 kg and 5 kg packs.',
    description:
      'Two-part epoxy grout that fills tile joints and cures into a strong, water-resistant, stain-resistant finish for bathrooms, kitchens and wet areas.',
    overview:
      'Unlike cement grout, two-component epoxy grout does not absorb water, soap scum, or kitchen spills—keeping joints hygienic, stain-free, and locked in place.',
    bestFor: 'Bathrooms, kitchens, balconies and wet or high-use areas.',
    keyBenefits: [
      'Resists water and stains',
      'Helps stop tiles shifting',
      'Neat, durable joint that is easy to clean',
      'Available in 1 kg and 5 kg packs'
    ],
    howToApply: [
      'Ensure tile joints are clean, dry, and free of spacer debris after adhesive has cured.',
      'Mix Part A and Part B thoroughly in the exact ratio given in the TDS.',
      'Work in small sections and press epoxy firmly into joints with a hard rubber float.',
      'Remove excess epoxy promptly within working time using a damp scrub pad and clean water.',
      'Allow full cure as stated in the TDS before exposing joints to heavy water flow.'
    ],
    techSpecs: [
      { label: 'Pack Sizes', value: '1 kg and 5 kg' },
      { label: 'System', value: '2-Component Epoxy Resin + Hardener' },
      { label: 'Colours', value: 'Available in multiple colours (check TDS / shade card)' },
      { label: 'Mix Ratio & Pot Life', value: 'As per Product TDS' },
      { label: 'Joint Width, Coverage & Cure Time', value: 'As per Product TDS' }
    ],
    relatedIds: ['3-component-epoxy-tile-grout-plus', 'fasten-tile-grout', 'shine-care-tile-and-granite-cleaner'],
    faqs: [
      {
        q: 'Why use epoxy grout instead of cement grout?',
        a: 'Epoxy grout resists water and stains, so joints stay cleaner and last longer in wet areas.'
      },
      {
        q: 'Is epoxy grout hard to apply?',
        a: 'It must be mixed and applied within its working time and excess cleaned promptly. Work in small sections and follow the TDS.'
      },
      {
        q: 'Where should I use it?',
        a: 'Bathrooms, kitchens, balconies and any area exposed to water or stains.'
      }
    ]
  },
  {
    id: '3-component-epoxy-tile-grout-plus',
    url: '/products/grouts-and-joint-fillers/3-component-epoxy-tile-grout-plus/',
    name: '3-Component Epoxy Tile Grout Plus',
    h1: '3-Component Epoxy Tile Grout Plus Kit',
    powerCode: '3C',
    tagline: '3C EPOXY GROUT PLUS',
    grade: '3-Component Kit',
    isStandard: 'High-Performance Epoxy Kit',
    category: 'Epoxy & Grouts',
    packSize: 'Kit (See TDS)',
    packOptions: ['Standard Kit'],
    colour: 'Many colours',
    suitabilityTag: 'Heavy-Duty & Commercial Joints',
    color: '#4338ca',
    imagePath: null,
    quickAnswer:
      'Fasten 3-Component Epoxy Grout is a versatile, high-performance kit that provides strong bonding and durable tile joints.',
    description:
      'Versatile, high-performance 3-component epoxy grout kit that provides strong bonding and durable, water-resistant tile joints.',
    overview:
      'Built for demanding residential and commercial floors where maximum joint durability, stain resistance, and consistent colour finish are required.',
    bestFor: 'Demanding wet zones, commercial floors, and areas needing durable water-resistant joints.',
    keyBenefits: [
      'Strong bond and high mechanical joint durability',
      'Water- and stain-resistant finish',
      'Premium finish for demanding areas'
    ],
    howToApply: [
      'Clean joints thoroughly once tile adhesive has fully set.',
      'Combine the resin, hardener, and third filler/colour component per TDS instructions.',
      'Pack joints completely using a hard rubber float, working in manageable sections.',
      'Emulsify and wipe excess residue cleanly before pot life expires.',
      'Protect joints during cure period stated in the TDS.'
    ],
    techSpecs: [
      { label: 'Kit Contents', value: 'Three components (Resin + Hardener + Filler/Colour — confirm in TDS)' },
      { label: 'Colours & Pack Size', value: 'Refer to Product TDS' },
      { label: 'Pot Life & Cure Time', value: 'As per Product TDS' }
    ],
    relatedIds: ['2-component-epoxy-tile-grout', 'fasten-tile-grout'],
    faqs: [
      {
        q: 'What is the difference between 2-component and 3-component epoxy grout?',
        a: 'The 3-component kit adds a third part, usually a filler or colour component, to the resin and hardener. Confirm what your kit contains in the TDS.'
      },
      {
        q: 'Where is it used?',
        a: 'Where strong, durable, water-resistant joints are needed.'
      }
    ]
  },
  {
    id: 'admixture-grout-hardener',
    url: '/products/admixtures/admixture-grout-hardener/',
    name: 'Fasten Admixture (Grout Hardener)',
    h1: 'Fasten Admixture: Integral Waterproofing Additive',
    powerCode: 'ADM',
    tagline: 'WATERPROOFING ADMIXTURE',
    grade: 'Integral Waterproofing',
    isStandard: 'For Mortar, Plaster, Concrete & Grout',
    category: 'Admixtures',
    packSize: 'See TDS',
    packOptions: ['Standard Pack'],
    colour: 'As per TDS',
    suitabilityTag: 'Mortar, Plaster, Concrete & Grout',
    color: '#0369a1',
    imagePath: null,
    quickAnswer:
      'Fasten Admixture is added to cement mortar, plaster, concrete or grout to help stop water seeping through and to extend the life of the finished work.',
    description:
      'Integral waterproofing additive for cement mortar, plaster, concrete and tile grout that helps reduce water seepage and extend durability.',
    overview:
      'Mixed directly into cementitious mixes during preparation, Fasten Admixture reduces capillary water absorption and strengthens grout and plaster against dampness.',
    bestFor: 'Cement mortar, plaster, concrete and cementitious tile grout.',
    keyBenefits: [
      'Helps reduce water seepage',
      'Mixed into the material, so protection is built in',
      'Helps extend the life of grout and mortar'
    ],
    howToApply: [
      'Measure the exact dosage specified in the Product TDS per cement bag or grout pack.',
      'Pre-mix Fasten Admixture with the gauging water.',
      'Add to dry cement-sand mortar, plaster, concrete, or Fasten Tile Grout and mix thoroughly.',
      'Apply the mix as normal and follow standard curing practices.'
    ],
    techSpecs: [
      { label: 'Application', value: 'Integral waterproofing for mortar, plaster, concrete & grout' },
      { label: 'Dosage', value: 'Follow exact dosage per bag / cubic metre in Product TDS' },
      { label: 'Pack Size & Mixing Method', value: 'As per Product TDS' }
    ],
    relatedIds: ['fasten-tile-grout', '5x-power-block-fix-adhesive'],
    faqs: [
      {
        q: 'What is an integral waterproofing admixture?',
        a: 'It is a liquid or powder mixed into mortar, plaster or concrete so the material itself resists water.'
      },
      {
        q: 'How much should I add?',
        a: 'Use the dosage in the TDS. Do not guess.'
      },
      {
        q: 'Can it replace a waterproofing coating?',
        a: 'It reduces seepage through the mix; for exposed or critical areas, ask our experts about a full waterproofing system.'
      }
    ]
  },
  {
    id: 'shine-care-tile-and-granite-cleaner',
    url: '/products/stone-care-and-cleaners/shine-care-tile-and-granite-cleaner/',
    name: 'Shine Care Tile and Granite Cleaner',
    h1: 'Shine Care Tile and Granite Cleaner: Restore the Original Shine',
    powerCode: 'CARE',
    tagline: 'SHINECARE CLEANER',
    grade: 'Tile, Granite & Marble Care',
    isStandard: 'Daily & Stain-Removal Cleaner',
    category: 'Cleaners & Care',
    packSize: 'See TDS',
    packOptions: ['Standard Bottle'],
    colour: 'Clear / Liquid',
    suitabilityTag: 'Ceramic, Granite & Marble',
    color: '#2563eb',
    imagePath: null,
    quickAnswer:
      'Fasten Shine Care is a cleaner and stain remover that restores the original gleam of ceramic tiles, granite and marble. For regular cleaning, add a capful to water and mop.',
    description:
      'Cleaner and stain remover that restores the original shine of ceramic tiles, granite and marble. Add a capful to water and mop for daily care.',
    overview:
      'Routine mopping with plain water leaves behind mineral deposits and dull soap film. Shine Care lifts surface grime safely without harsh treatments so floors look freshly laid.',
    bestFor: 'Ceramic tiles, granite and marble floors and surfaces.',
    keyBenefits: [
      'Cleans and removes stains',
      'Restores shine on ceramic, granite and marble',
      'Simple to use: one capful in water',
      'Low-cost way to keep floors looking new'
    ],
    howToApply: [
      'For daily cleaning, add one capful of Shine Care to a bucket of clean water.',
      'Mop the tiled, granite, or marble floor evenly.',
      'Allow the floor to air dry—no complicated rinsing needed for routine dilution.',
      'For stubborn stains, follow label / TDS dilution instructions and test on a hidden corner first.'
    ],
    techSpecs: [
      { label: 'Surfaces Suitable', value: 'Ceramic tiles, granite and marble' },
      { label: 'Routine Dilution', value: 'One capful in water and mop (see label / TDS)' },
      { label: 'Pack Sizes, Surfaces to Avoid & Shelf Life', value: 'Refer to Product Label / TDS' }
    ],
    relatedIds: ['fasten-tile-grout', '2-component-epoxy-tile-grout', '6x-power-natural-stone-and-granite-adhesive'],
    faqs: [
      {
        q: 'How do I use Shine Care?',
        a: 'Add a capful to water, mop the floor, and let it dry. Follow the label.'
      },
      {
        q: 'Why have my tiles lost their shine?',
        a: 'Dirt film, soap residue and mineral deposits dull the surface over time.'
      },
      {
        q: 'Is it safe for marble?',
        a: 'Its description lists granite and marble. Test on a small hidden area first.'
      }
    ]
  }
];

// ============================================================================
// BILINGUAL COPY (EN / हिंदी) — SEO & AEO CONTENT v1
// ============================================================================
const COPY = {
  en: {
    nav: {
      products: 'Products',
      solutions: 'Solutions',
      dealers: 'Dealers',
      resources: 'Resources',
      support: 'Support',
      about: 'About',
      contact: 'Ask an Expert'
    },
    slides: [
      {
        badge: 'Made in India • Sonipat & Behror',
        title: 'Tile Adhesives, Grouts and Stone Care, Made in India',
        subtitle:
          'Strong bonds for tiles, marble, granite and blocks. Trusted by builders, contractors and homeowners across North India.',
        ctaPrimary: 'Explore Products',
        ctaPrimaryTarget: 'products',
        ctaSecondary: 'Find a Dealer',
        ctaSecondaryTarget: 'dealers',
        image:
          'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=85'
      },
      {
        badge: 'Smart Product Recommendation',
        title: 'Not Sure Which Adhesive to Use?',
        subtitle:
          'Tell us your tile type and location. We will recommend the right Fasten product.',
        ctaPrimary: 'Use the Product Selector',
        ctaPrimaryTarget: 'tools',
        ctaSecondary: 'Ask an Expert',
        ctaSecondaryTarget: 'enquiry',
        image:
          'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=85'
      }
    ],
    quickAnswer:
      'Fasten Chemicals is an Indian manufacturer of tile and stone adhesives, tile grouts, epoxy grouts, a waterproofing admixture and tile cleaners. Our products are made at factories in Sonipat, Haryana and Behror, Rajasthan, and are sold through distributors in Haryana, Delhi, Punjab and Uttar Pradesh.',
    welcomeBadge: 'WELCOME TO FASTEN CHEMICALS',
    welcomeHeading: 'Good Tiling Starts With the Right Bond',
    categoriesBadge: 'SHOP BY CATEGORY',
    categoriesHeading: 'Tile Adhesives, Joint Fillers, Care & Tools',
    productsBadge: 'FASTEN POWER SERIES',
    productsHeading: 'Adhesives, Epoxy Grouts & Care Range',
    guideBadge: 'QUICK SELECTION GUIDE',
    guideHeading: 'Which Fasten Adhesive Is Right for My Job?',
    vsBadge: 'TECHNICAL COMPARISON',
    vsHeading: 'Tile Adhesive vs Cement: Which Is Better for Tiling?',
    toolsBadge: 'SMART SITE TOOLS',
    toolsHeading: 'Calculate, Select & Mix with Precision',
    solutionsBadge: 'SOLUTIONS TO COMMON TILING PROBLEMS',
    solutionsHeading: 'Solving Modern Tile & Stone Fixing Challenges',
    aboutBadge: 'WHY CHOOSE FASTEN',
    aboutHeading: 'Consistent Quality & Technical Support on Every Site',
    processBadge: 'HOW TO USE TILE ADHESIVE',
    processHeading: '4 Simple Steps for a Strong, Lasting Bond',
    projectsBadge: 'PROJECTS WE HAVE SUPPLIED',
    projectsHeading: 'Trusted Across Residential, Hospitality & Institutional Sites',
    blogBadge: 'LATEST FROM THE BLOG',
    blogHeading: 'Practical Guides & Tiling Knowledge Base',
    faqBadge: 'FREQUENTLY ASKED QUESTIONS',
    faqHeading: 'Answers About Fasten Adhesives, Grouts & Buying',
    enquiryBadge: 'TALK TO A FASTEN EXPERT',
    enquiryHeading: 'Tell Us What You Are Fixing and We Will Suggest the Right Product'
  },
  hi: {
    nav: {
      products: 'उत्पाद',
      solutions: 'समाधान',
      dealers: 'डीलर्स',
      resources: 'संसाधन',
      support: 'सहायता',
      about: 'हमारे बारे में',
      contact: 'विशेषज्ञ से पूछें'
    },
    slides: [
      {
        badge: 'मेड इन इंडिया • सोनीपत और बहरोड़',
        title: 'टाइल एडहेसिव्स, ग्राउट्स और स्टोन केयर, मेड इन इंडिया',
        subtitle:
          'टाइल्स, मार्बल, ग्रेनाइट और ब्लॉक्स के लिए मजबूत पकड़। उत्तर भारत के बिल्डर्स, ठेकेदारों और घर मालिकों का भरोसा।',
        ctaPrimary: 'उत्पाद देखें',
        ctaPrimaryTarget: 'products',
        ctaSecondary: 'डीलर खोजें',
        ctaSecondaryTarget: 'dealers',
        image:
          'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=85'
      },
      {
        badge: 'स्मार्ट उत्पाद चयन',
        title: 'कौन सा एडहेसिव उपयोग करें, तय नहीं कर पा रहे?',
        subtitle:
          'हमें अपनी टाइल का प्रकार और स्थान बताएं। हम आपको सही फास्टन उत्पाद की सलाह देंगे।',
        ctaPrimary: 'प्रोडक्ट सेलेक्टर उपयोग करें',
        ctaPrimaryTarget: 'tools',
        ctaSecondary: 'विशेषज्ञ से पूछें',
        ctaSecondaryTarget: 'enquiry',
        image:
          'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=85'
      }
    ],
    quickAnswer:
      'फास्टन केमिकल्स टाइल और स्टोन एडहेसिव्स, टाइल ग्राउट्स, एपॉक्सी ग्राउट्स, वॉटरप्रूफिंग एडमिक्सचर और टाइल क्लीनर्स का भारतीय निर्माता है। हमारे उत्पाद सोनीपत (हरियाणा) और बहरोड़ (राजस्थान) के कारखानों में बनते हैं और हरियाणा, दिल्ली, पंजाब तथा उत्तर प्रदेश में डिस्ट्रीब्यूटर्स के माध्यम से उपलब्ध हैं।',
    welcomeBadge: 'फास्टन केमिकल्स में आपका स्वागत है',
    welcomeHeading: 'अच्छी टाइलिंग की शुरुआत सही पकड़ से होती है',
    categoriesBadge: 'श्रेणी के अनुसार चुनें',
    categoriesHeading: 'टाइल एडहेसिव्स, जॉइंट फिलर्स, केयर और टूल्स',
    productsBadge: 'फास्टन पावर सीरीज़',
    productsHeading: 'एडहेसिव्स, एपॉक्सी ग्राउट्स और केयर रेंज',
    guideBadge: 'त्वरित चयन गाइड',
    guideHeading: 'मेरे काम के लिए कौन सा फास्टन एडहेसिव सही है?',
    vsBadge: 'तकनीकी तुलना',
    vsHeading: 'टाइल एडहेसिव बनाम सीमेंट: टाइलिंग के लिए क्या बेहतर है?',
    toolsBadge: 'स्मार्ट साइट टूल्स',
    toolsHeading: 'सटीक कवरेज, चुनाव और मिक्सिंग गाइड',
    solutionsBadge: 'आम टाइलिंग समस्याओं के समाधान',
    solutionsHeading: 'आधुनिक टाइल और स्टोन फिक्सिंग समस्याओं का हल',
    aboutBadge: 'फास्टन क्यों चुनें',
    aboutHeading: 'हर बैग में एक समान गुणवत्ता और विशेषज्ञ सहायता',
    processBadge: 'टाइल एडहेसिव कैसे उपयोग करें',
    processHeading: 'मजबूत और टिकाऊ पकड़ के 4 आसान चरण',
    projectsBadge: 'हमारे प्रमुख प्रोजेक्ट्स',
    projectsHeading: 'आवासीय, होटल, स्कूल और कमर्शियल प्रोजेक्ट्स का भरोसा',
    blogBadge: 'ब्लॉग से नवीनतम लेख',
    blogHeading: 'टाइलिंग और दीवार की सीलन से जुड़े उपयोगी गाइड',
    faqBadge: 'अक्सर पूछे जाने वाले प्रश्न',
    faqHeading: 'फास्टन एडहेसिव्स, ग्राउट्स और खरीदारी से जुड़े सवाल',
    enquiryBadge: 'फास्टन विशेषज्ञ से बात करें',
    enquiryHeading: 'बताएं आप क्या फिक्स कर रहे हैं, हम सही उत्पाद सुझाएंगे'
  }
};

// ============================================================================
// SHOP BY CATEGORY (5 ACTIVE CATEGORIES PER BRD SECTION 6 & SEO CONTENT v1)
// ============================================================================
const CATEGORIES = [
  {
    id: 'cat-adhesives',
    title: 'Tile & Stone Adhesives',
    desc: 'Six Power adhesives for ceramic, vitrified, stone and AAC blocks.',
    count: '9 Products',
    filter: 'Tile & Stone Adhesives',
    icon: Layers,
    image:
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'cat-grouts',
    title: 'Tile Joint Fillers',
    desc: 'Tile grout and epoxy grout in many colours for stain-resistant joints.',
    count: '3 Products',
    filter: 'Epoxy & Grouts',
    icon: Grid,
    image:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'cat-cleaners',
    title: 'Stone Care & Cleaners',
    desc: 'Shine Care cleaner for tiles and granite to remove stains and cement haze.',
    count: '1 Product',
    filter: 'Cleaners & Care',
    icon: Sparkles,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'cat-admixtures',
    title: 'Admixtures',
    desc: 'Integral waterproofing additive for mortar and plaster to reduce seepage.',
    count: '1 Product',
    filter: 'Admixtures',
    icon: Droplets,
    image:
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'cat-tools',
    title: 'Tools & Accessories',
    desc: 'Notched trowels and application tools for even, void-free adhesive beds.',
    count: 'Site Tools',
    filter: 'All',
    icon: Wrench,
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80'
  }
];

// ============================================================================
// DISCOVER SOLUTIONS (EXACT 6 SOLUTIONS FROM SEO & AEO CONTENT v1)
// ============================================================================
const SOLUTIONS = [
  {
    id: 'sol-outdoor',
    tag: 'EXTERIOR TILING',
    title: 'Outdoor tile installation',
    excerpt:
      'Prevent debonding caused by rain, UV heat, and temperature changes on outdoor walls and floors.',
    recommended: '4X / 6X Power Adhesive',
    productId: '4x-power-tile-and-stone-adhesive',
    icon: Building2,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sol-breaking',
    tag: 'ZERO HOLLOW SOUND',
    title: 'Tiles breaking or cracking',
    excerpt:
      'Full-bed notched-trowel coverage eliminates air pockets under vitrified tiles so corners never crack.',
    recommended: '3X / 4X Power Adhesive',
    productId: '3x-power-slurry-adhesive',
    icon: Hammer,
    image:
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sol-shine',
    tag: 'SURFACE RESTORATION',
    title: 'Tiles losing their shine',
    excerpt:
      'Restore original gloss on ceramic, granite and marble by removing hard-water stains and cement haze.',
    recommended: 'Shine Care Cleaner',
    productId: 'shine-care-tile-and-granite-cleaner',
    icon: Sparkles,
    image:
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sol-epoxy',
    tag: 'WET AREAS',
    title: 'Why epoxy grout is needed',
    excerpt:
      'Water-resistant and stain-resistant epoxy grout keeps bathroom and kitchen tile joints clean and durable.',
    recommended: '2-Component Epoxy Grout',
    productId: '2-component-epoxy-tile-grout',
    icon: Droplets,
    image:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sol-not-cement',
    tag: 'ADHESIVE VS CEMENT',
    title: 'Why choose tile adhesive, not cement',
    excerpt:
      'Vitrified tiles are dense and do not absorb water. Polymer-modified adhesives deliver the grip plain cement cannot.',
    recommended: '2X Power Vitrified',
    productId: '2x-power-vitrified-tile-adhesive',
    icon: CheckCircle2,
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sol-wood-steel',
    tag: 'SPECIAL SUBSTRATES',
    title: 'Bonding wood, steel and glass',
    excerpt:
      'Use versatile reactive polyurethane adhesive for bonding tiles and stone onto wood, steel, and glass surfaces.',
    recommended: 'PUA Superlastic Ultra',
    productId: 'pua-superlastic-ultra',
    icon: Shield,
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
  }
];

// ============================================================================
// WHICH FASTEN ADHESIVE IS RIGHT FOR MY JOB? (FROM SEO & AEO CONTENT v1)
// ============================================================================
const ADHESIVE_GUIDE_ROWS = [
  {
    job: 'Ceramic, terracotta or quarry tiles',
    product: '1X Power Tile Adhesive',
    pack: '20 kg',
    productId: '1x-power-tile-adhesive'
  },
  {
    job: 'Vitrified tiles or natural stone, indoors',
    product: '2X Power Vitrified Tile Adhesive',
    pack: '20 kg',
    productId: '2x-power-vitrified-tile-adhesive'
  },
  {
    job: 'Tiles or stone where vibration and tile noise are a concern',
    product: '3X Power Slurry Adhesive',
    pack: '20 kg',
    productId: '3x-power-slurry-adhesive'
  },
  {
    job: 'Tiles, mosaics and stone on walls and floors, indoors or outdoors',
    product: '4X Power Tile & Stone Adhesive',
    pack: '20 kg',
    productId: '4x-power-tile-and-stone-adhesive'
  },
  {
    job: 'AAC blocks and bricks',
    product: '5X Power Block-Fix Adhesive',
    pack: '20 kg',
    productId: '5x-power-block-fix-adhesive'
  },
  {
    job: 'Natural stone and granite in high-vibration areas',
    product: '6X Power Natural Stone & Granite Adhesive',
    pack: '20 kg',
    productId: '6x-power-natural-stone-and-granite-adhesive'
  },
  {
    job: 'Bonding a wide range of surfaces',
    product: 'PUA Superlastic Ultra',
    pack: '2, 5, 10 kg',
    productId: 'pua-superlastic-ultra'
  }
];

// ============================================================================
// TILE ADHESIVE VS CEMENT TABLE (FROM SEO & AEO CONTENT v1)
// ============================================================================
const ADHESIVE_VS_CEMENT = [
  {
    point: 'Composition',
    adhesive: 'Cement plus polymers and additives, made for fixing tiles',
    cement: 'General-purpose binder, mixed with sand'
  },
  {
    point: 'Application',
    adhesive: 'Thin bed with a notched trowel; even and fast',
    cement: 'Thick bed; needs more skill and labour'
  },
  {
    point: 'Performance',
    adhesive: 'Flexible, strong bond; handles small movement and temperature change',
    cement: 'Rigid; can crack under stress'
  },
  {
    point: 'Water resistance',
    adhesive: 'Resists moisture, suits bathrooms and kitchens',
    cement: 'Less resistant; risk of efflorescence and loose tiles'
  },
  {
    point: 'Setting time',
    adhesive: 'Faster; grout and use the floor sooner',
    cement: 'Longer curing needed'
  },
  {
    point: 'Versatility',
    adhesive: 'Concrete, plasterboard, existing tiles, outdoor and high-traffic areas',
    cement: 'Mostly traditional concrete bases'
  }
];

// ============================================================================
// WHY CHOOSE FASTEN (4 PILLARS — VERIFIED PER BRD SECTION 9)
// ============================================================================
const WHY_CHOOSE_FASTEN = [
  {
    icon: Factory,
    title: 'Modern manufacturing',
    desc: 'Controlled batching at two factories in Sonipat (Haryana) and Behror (Rajasthan) for consistent quality in every bag.'
  },
  {
    icon: BadgeCheck,
    title: 'Quality checks',
    desc: 'Every batch is tested before dispatch so contractors and builders get dependable site performance.'
  },
  {
    icon: Users,
    title: 'Expert team',
    desc: 'Technical staff who advise on product choice, surface preparation and right application methods.'
  },
  {
    icon: Phone,
    title: 'Support when you need it',
    desc: 'Call, WhatsApp or submit a query; our team replies promptly to help you choose the right solution.'
  }
];

// ============================================================================
// PROJECTS WE HAVE SUPPLIED (14 REAL PROJECTS FROM SEO & AEO CONTENT v1)
// ============================================================================
const SUPPLIED_PROJECTS = [
  { name: 'CHD City', city: 'Karnal', type: 'Residential' },
  { name: 'Themis Barbecue House', city: 'Karnal', type: 'Hospitality' },
  { name: 'INR Royal City', city: 'Karnal', type: 'Residential' },
  { name: 'Days Hotel', city: 'Panipat', type: 'Hospitality' },
  { name: 'Hotel Hive', city: 'Panipat', type: 'Hospitality' },
  { name: 'Bal Vikash Progressive School', city: 'Panipat', type: 'Institutional' },
  { name: 'Sanatan Dharm Vidya Mandir School', city: 'Panipat', type: 'Institutional' },
  { name: 'Morning Glory Public School', city: 'Panipat', type: 'Institutional' },
  { name: 'Dr. M.K.K. Arya Model School', city: 'Panipat', type: 'Institutional' },
  { name: 'Delhi World Public School', city: 'Samalkha', type: 'Institutional' },
  { name: 'Blue Ridge', city: 'Pune', type: 'Residential' },
  { name: 'Megapolis', city: 'Pune', type: 'Residential' },
  { name: 'Duet Hotel', city: 'Hyderabad', type: 'Hospitality' },
  { name: 'TCS and L&T', city: 'Hyderabad', type: 'Commercial' }
];

// ============================================================================
// LATEST FROM THE BLOG (3 POSTS WITH UNIQUE EXCERPTS FROM SEO CONTENT v1)
// ============================================================================
const BLOG_POSTS = [
  {
    id: 'blog-1',
    date: '1 Aug 2024',
    tag: 'Waterproofing Guide',
    title: 'Easy Step-by-Step Guide: Treating Wall Dampness',
    excerpt:
      'Identify the moisture source, strip loose plaster, apply an integral waterproofing admixture in mortar, and seal surfaces before repainting or tiling.',
    image:
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'blog-2',
    date: '1 Aug 2024',
    tag: 'Prevention Tips',
    title: 'Understanding Wall Dampness: Types, Causes and Prevention Tips',
    excerpt:
      'Learn the difference between rising damp, penetrating rain seepage, and condensation—and how proper grouting and plaster additives stop them early.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'blog-3',
    date: '1 Jul 2024',
    tag: 'Application Guide',
    title: 'How to Tile a Swimming Pool: Easy Step-by-Step Guide',
    excerpt:
      'Prepare a waterproofed concrete shell, comb a high-polymer deformable adhesive with a notched trowel, and seal joints with stain-free epoxy grout.',
    image:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
  }
];

// ============================================================================
// HOMEPAGE FAQs (8 EXACT Q&As FOR FAQPage SCHEMA — SEO & AEO CONTENT v1)
// ============================================================================
const HOMEPAGE_FAQS = [
  {
    q: 'What does Fasten Chemicals make?',
    a: 'Fasten Chemicals makes tile and stone adhesives, tile grouts, epoxy grouts, a waterproofing admixture and a tile and granite cleaner. We also offer the PUA Superlastic Ultra adhesive for bonding a wide range of surfaces.'
  },
  {
    q: 'Why is tile adhesive better than cement for fixing tiles?',
    a: 'Tile adhesive gives a stronger, more flexible bond than cement. It resists moisture, is applied in a thin layer, and sets faster, so tiles are less likely to crack, sag or come loose.'
  },
  {
    q: 'How do I use tile adhesive?',
    a: 'Mix the adhesive powder with clean water as stated on the bag, spread it on the clean, dry surface with a notched trowel, and press the tile firmly into place. Let it set before grouting the joints.'
  },
  {
    q: 'How do I choose the right Fasten adhesive?',
    a: 'Choose by tile type and location. Use 1X for ceramic, 2X for vitrified and stone, 3X and 6X where vibration is a concern, 4X for tiles, mosaics and stone inside and outside, and 5X for AAC blocks. Our Product Selector or an expert can confirm in a minute.'
  },
  {
    q: 'Can Fasten recommend a solution for my site?',
    a: 'Yes. Share your project details, the material you are fixing and the conditions, and our team will recommend a product. We can also arrange a site demonstration.'
  },
  {
    q: 'Does Fasten make custom products?',
    a: 'Fasten accepts contract manufacturing and private-label enquiries. Use our Business Enquiry form to discuss formulation and quantity.'
  },
  {
    q: 'Does Fasten export?',
    a: 'Fasten accepts export enquiries. Please submit the enquiry form with your country and requirement.'
  },
  {
    q: 'Where can I buy Fasten products?',
    a: 'Fasten products are available through our distributors in Haryana, Delhi, Punjab and Uttar Pradesh. Use Find a Dealer and enter your pincode.'
  }
];

// ============================================================================
// TECHNICAL DOCUMENTS & PROCESS STEPS
// ============================================================================
const INITIAL_DOCS = [
  {
    id: 'doc-1',
    type: 'TDS',
    title: 'Fasten 1X–6X Power Tile Adhesive Master TDS',
    size: '1.8 MB PDF',
    downloads: 1420
  },
  {
    id: 'doc-2',
    type: 'TDS',
    title: '5X Power AAC Block Joint Mortar (ASTM C1660-09)',
    size: '1.1 MB PDF',
    downloads: 865
  },
  {
    id: 'doc-3',
    type: 'SDS',
    title: 'Fasten Epox 2C & 3C Safety Data Sheet (SDS)',
    size: '940 KB PDF',
    downloads: 612
  },
  {
    id: 'doc-4',
    type: 'Catalogue',
    title: 'Fasten Chemicals 2026 Corporate Product Catalogue',
    size: '6.4 MB PDF',
    downloads: 2390
  }
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Clean & Prepare Surface',
    desc: 'Ensure the substrate is clean, dry, and free of dust, grease, or loose mortar before application.',
    icon: ClipboardCheck
  },
  {
    num: '02',
    title: 'Mix with Clean Water',
    desc: 'Mix the adhesive powder with clean water as stated on the bag into a smooth, lump-free paste.',
    icon: Wrench
  },
  {
    num: '03',
    title: 'Comb with Notched Trowel',
    desc: 'Spread an even thin bed on the surface with a notched trowel for full, uniform tile contact.',
    icon: Ruler
  },
  {
    num: '04',
    title: 'Press Tile & Grout Joints',
    desc: 'Press the tile firmly into place and let it set before grouting the joints with Fasten Tile or Epoxy Grout.',
    icon: Package
  }
];

const TESTIMONIALS = [
  {
    id: 't-1',
    name: 'Rajesh Sharma',
    role: 'Authorized Distributor • Sonipat, Haryana',
    duration: '01:42',
    quote:
      'Consistent 20kg bag quality and same-day dispatch from the Barhi plant have doubled our repeat contractor orders.',
    thumb:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 't-2',
    name: 'Vikramjit Singh',
    role: 'Lead Tiling Contractor • Chandigarh',
    duration: '02:08',
    quote:
      '4X Maxxgrip S2 holds 4×8 ft porcelain slabs on vertical lobby walls with zero slippage and super smooth trowelability.',
    thumb:
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 't-3',
    name: 'Ar. Meenakshi Verma',
    role: 'Principal Architect • Jaipur, Rajasthan',
    duration: '01:55',
    quote:
      'Fasten’s technical team provided full IS 15477 TDS documentation and on-site pull-off verification for our hotel facade.',
    thumb:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  }
];

// ============================================================================
// SAFE IMAGE WITH ARCHITECTURAL TILE-GRID FALLBACK
// ============================================================================
const FALLBACK_TILE_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <pattern id="g" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#ffcb0f" stroke-opacity="0.18" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="800" height="500" fill="#1c1c1c"/>
      <rect width="800" height="500" fill="url(#g)"/>
      <text x="50%" y="50%" text-anchor="middle" fill="#ffcb0f" font-family="Poppins, sans-serif" font-weight="800" font-size="22">FASTEN CHEMICALS</text>
    </svg>`
  );

function SafeImage({ src, alt, className = '' }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_TILE_SVG);
  useEffect(() => {
    setImgSrc(src || FALLBACK_TILE_SVG);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (imgSrc !== FALLBACK_TILE_SVG) setImgSrc(FALLBACK_TILE_SVG);
      }}
      className={className}
    />
  );
}

// ============================================================================
// FASTEN CHEMICALS BRAND LOGO
// ============================================================================
function FastenLogo({ light = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="w-10 h-10 rounded-2xl bg-[#ffcb0f] text-[#1c1c1c] flex items-center justify-center shadow-md shadow-[#ffcb0f]/30 shrink-0">
        <svg viewBox="0 0 40 40" className="w-6 h-6" fill="none">
          <path
            d="M8 10h24v6H15v5h13v5H15v8H8V10z"
            fill="currentColor"
          />
          <circle cx="30" cy="30" r="4" fill="#1c1c1c" />
        </svg>
      </div>
      <div className="text-left leading-none">
        <div
          className={`text-lg font-bold tracking-tight ${
            light ? 'text-white' : 'text-[#1c1c1c]'
          }`}
        >
          Fasten<span className="text-[#ffcb0f]">®</span>
        </div>
        <div
          className={`text-[9px] font-semibold uppercase tracking-[0.22em] mt-0.5 ${
            light ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          CHEMICALS
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// HYBRID PRODUCT BAG VISUAL (UPLOADED JPG + PHOTOREALISTIC SVG FALLBACK)
// ============================================================================
function FastenBagVisual({ product, className = 'w-40 h-52' }) {
  const [imgFailed, setImgFailed] = useState(!product?.imagePath);
  const accent = product?.color || '#ea580c';

  if (!imgFailed && product?.imagePath) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <img
          src={product.imagePath}
          alt={product.name}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.28)]"
        />
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 220 300"
        className="w-full h-full drop-shadow-[0_14px_18px_rgba(0,0,0,0.25)]"
        aria-label={product?.name || 'Fasten Chemicals Bag'}
      >
        {/* Bag Silhouette */}
        <path
          d="M28 14 Q110 22 192 14 L204 82 Q210 155 204 282 Q110 292 16 282 Q10 155 16 82 Z"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="2"
        />
        {/* Top Colored Stitch Band */}
        <path d="M28 14 Q110 22 192 14 L196 46 Q110 54 24 46 Z" fill={accent} />
        <line
          x1="30"
          y1="26"
          x2="190"
          y2="26"
          stroke="#ffffff"
          strokeDasharray="5 4"
          strokeWidth="1.5"
          strokeOpacity="0.8"
        />
        {/* Bottom Colored Band */}
        <path d="M18 250 Q110 262 202 250 L204 282 Q110 292 16 282 Z" fill={accent} />
        {/* Brand Box */}
        <rect
          x="52"
          y="54"
          width="116"
          height="32"
          rx="10"
          fill="#ffffff"
          stroke={accent}
          strokeWidth="2.5"
        />
        <text
          x="110"
          y="75"
          textAnchor="middle"
          fill="#1c1c1c"
          fontSize="17"
          fontWeight="900"
        >
          Fasten®
        </text>
        {/* Power Ribbon */}
        <rect x="38" y="94" width="144" height="22" rx="4" fill={accent} />
        <text
          x="110"
          y="109"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="10"
          fontWeight="800"
        >
          {product?.powerCode} {product?.tagline}
        </text>
        {/* GreenPro Diamond & Tile Graphic */}
        <polygon points="82,126 112,156 82,186 52,156" fill="#2e8b22" opacity="0.92" />
        <line x1="67" y1="141" x2="97" y2="171" stroke="#fff" strokeWidth="1.5" />
        <line x1="97" y1="141" x2="67" y2="171" stroke="#fff" strokeWidth="1.5" />
        {/* IS Standard Mark */}
        <rect
          x="138"
          y="132"
          width="42"
          height="26"
          rx="4"
          fill="#fff"
          stroke="#1c1c1c"
          strokeWidth="1.5"
        />
        <text
          x="159"
          y="149"
          textAnchor="middle"
          fill="#1c1c1c"
          fontSize="11"
          fontWeight="900"
        >
          ISI
        </text>
        {/* Dark Lower Spec Panel */}
        <rect x="20" y="192" width="180" height="52" rx="6" fill="#141414" />
        <text
          x="110"
          y="211"
          textAnchor="middle"
          fill="#ffcb0f"
          fontSize="9.5"
          fontWeight="700"
        >
          {product?.grade}
        </text>
        <text
          x="110"
          y="228"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11"
          fontWeight="800"
        >
          TILE & STONE ADHESIVE
        </text>
        {/* Pack Size Pill */}
        <rect x="132" y="166" width="54" height="22" rx="11" fill="#16a34a" />
        <text
          x="159"
          y="180"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="9.5"
          fontWeight="800"
        >
          {product?.packSize?.split(' ')[0]} {product?.packSize?.split(' ')[1] || ''}
        </text>
      </svg>
    </div>
  );
}

// ============================================================================
// ANIMATED COUNT-UP COUNTER
// ============================================================================
function AnimatedCounter({ target, suffix = '' }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

// ============================================================================
// SCROLL-TRIGGERED REVEAL WRAPPER (SMOOTH GPU ENTRANCE ANIMATIONS)
// ============================================================================
function ScrollReveal({ children, delay = 0, direction = 'up', className = '' }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'left'
      ? '-translate-x-6 opacity-0'
      : direction === 'right'
      ? 'translate-x-6 opacity-0'
      : direction === 'scale'
      ? 'scale-95 opacity-0'
      : 'translate-y-6 opacity-0';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// INTERACTIVE 3D TILT + SPECULAR SPOTLIGHT CARD
// ============================================================================
function TiltCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      sx: Math.round(px * 100),
      sy: Math.round(py * 100),
      active: true
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: tilt.active ? 'transform 120ms ease-out' : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)'
      }}
      className={`relative ${className}`}
    >
      {tilt.active && (
        <div
          className="pointer-events-none absolute inset-0 rounded-3xl z-20 transition-opacity duration-300"
          style={{
            background: `radial-gradient(280px circle at ${tilt.sx}% ${tilt.sy}%, rgba(255, 203, 15, 0.16), transparent 70%)`
          }}
        />
      )}
      {children}
    </div>
  );
}

// ============================================================================
// ANIMATED TILE-TEXTURE BACKDROP FOR WHITE & LIGHT SECTIONS
// ============================================================================
function AnimatedTileBackdrop({ variant = 'white' }) {
  const isWhite = variant === 'white';
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle drifting ceramic tile grid layer */}
      <div
        className={`absolute -inset-12 ${
          isWhite ? 'tile-grid-drift-white' : 'tile-grid-drift-light'
        }`}
      />

      {/* Ambient glossy tile light-sweep sheen */}
      <div className="tile-sheen-sweep absolute inset-0" />

      {/* Gently floating architectural ceramic tile squares */}
      <div
        className="tile-float-a absolute top-14 left-[6%] w-16 h-16 rounded-2xl border border-[#ffcb0f]/35 bg-[#ffcb0f]/[0.06] backdrop-blur-[1px]"
        style={{ transform: 'rotate(12deg)' }}
      />
      <div
        className="tile-float-b absolute top-1/3 right-[7%] w-24 h-24 rounded-3xl border border-slate-300/60 bg-white/50 shadow-sm"
        style={{ transform: 'rotate(-8deg)' }}
      />
      <div
        className="tile-float-c absolute bottom-16 left-[12%] w-12 h-12 rounded-xl border border-slate-300/50 bg-[#ffcb0f]/[0.08]"
        style={{ transform: 'rotate(24deg)' }}
      />
      <div
        className="tile-float-a absolute bottom-20 right-[14%] w-20 h-20 rounded-2xl border border-[#ffcb0f]/30 bg-white/40"
        style={{ transform: 'rotate(-16deg)', animationDelay: '1.6s' }}
      />

      {/* Soft notched-trowel ridge accent SVG in corner */}
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="absolute -bottom-10 -right-10 w-56 h-56 opacity-[0.07] text-[#1c1c1c]"
      >
        {[0, 22, 44, 66, 88, 110, 132, 154].map((offset) => (
          <path
            key={offset}
            d={`M ${offset} 220 Q ${offset + 40} 110 ${offset + 120} 0`}
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="10 10"
            className="animate-march-dash"
          />
        ))}
      </svg>
    </div>
  );
}

// ============================================================================
// INTERACTIVE HERO HEADLINE (WORD-BY-WORD REVEAL + HOVER LIFT + GOLD SHIMMER)
// ============================================================================
function InteractiveHeroTitle({ text }) {
  const words = text.split(' ');
  const highlightStart = Math.max(words.length - 3, 1);

  return (
    <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.2] tracking-[-0.015em] text-white flex flex-wrap gap-x-2.5 gap-y-1">
      {words.map((word, idx) => {
        const isAccent = idx >= highlightStart;
        return (
          <span
            key={`${word}-${idx}`}
            style={{ animationDelay: `${idx * 65}ms` }}
            className={`typo-word-reveal inline-block cursor-default transition-all duration-300 hover:-translate-y-1 ${
              isAccent ? 'typo-gold-shimmer font-bold' : 'text-white hover:text-[#ffcb0f]'
            }`}
          >
            {word}
          </span>
        );
      })}
    </h1>
  );
}

// ============================================================================
// SECTION HEADING COMPONENT (SCROLL-REVEAL + INTERACTIVE WORDS + EXPANDING BAR)
// ============================================================================
function SectionHeader({ badge, title, dark = false, centered = true }) {
  const [visible, setVisible] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = title.split(' ');

  return (
    <div
      ref={headerRef}
      className={`group/header flex flex-col ${
        centered ? 'items-center text-center' : 'items-start text-left'
      }`}
    >
      <span
        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] mb-3 transition-all duration-500 hover:tracking-[0.18em] cursor-default ${
          dark
            ? 'bg-[#ffcb0f]/15 text-[#ffcb0f] border border-[#ffcb0f]/30'
            : 'bg-[#ffcb0f]/20 text-[#8a6500] border border-[#ffcb0f]/45 shadow-sm'
        } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
      >
        <Sparkles className="w-3.5 h-3.5 animate-spin-slow shrink-0" />
        {badge}
      </span>

      <h2
        className={`text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.015em] leading-[1.25] flex flex-wrap gap-x-2 gap-y-1 ${
          centered ? 'justify-center' : 'justify-start'
        } ${dark ? 'text-white' : 'text-[#1c1c1c]'}`}
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            style={{ transitionDelay: `${idx * 45}ms` }}
            className={`inline-block cursor-default transition-all duration-500 hover:-translate-y-0.5 ${
              dark ? 'hover:text-[#ffcb0f]' : 'hover:text-[#c99200]'
            } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            {word}
          </span>
        ))}
      </h2>

      {/* Interactive animated golden accent bar */}
      <div
        className={`mt-3.5 flex items-center gap-1.5 ${
          centered ? 'justify-center' : 'justify-start'
        }`}
      >
        <span
          className={`h-1 rounded-full bg-[#ffcb0f] transition-all duration-700 ease-out group-hover/header:w-20 ${
            visible ? 'w-12 opacity-100' : 'w-0 opacity-0'
          }`}
        />
        <span
          className={`h-1 w-2 rounded-full transition-all duration-700 delay-150 ${
            dark ? 'bg-white/40' : 'bg-[#1c1c1c]/25'
          } ${visible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
        />
      </div>
    </div>
  );
}

// ============================================================================
// MAIN HOMEPAGE COMPONENT
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('en');
  const t = COPY[lang];

  // Multi-View Navigation ('home' | 'products' | 'product-detail')
  const [pageView, setPageView] = useState('home');
  const [activeProductId, setActiveProductId] = useState('2x-power-vitrified-tile-adhesive');
  const [listingSearch, setListingSearch] = useState('');
  const [listingSuitability, setListingSuitability] = useState('All');
  const [selectedPackOption, setSelectedPackOption] = useState('');
  const [openProdFaqIdx, setOpenProdFaqIdx] = useState(0);
  const [sampleModalProduct, setSampleModalProduct] = useState(null);
  const [sampleForm, setSampleForm] = useState({ name: '', phone: '', city: '', role: 'Contractor / Mason' });
  const [sampleSent, setSampleSent] = useState(false);
  const [tdsNotice, setTdsNotice] = useState('');

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [activeNav, setActiveNav] = useState('products');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [bondSlider, setBondSlider] = useState(72);
  const [selectedGuideIdx, setSelectedGuideIdx] = useState(1);
  const [yellowJobIdx, setYellowJobIdx] = useState(1);

  // Hero Slider (2 Banners from SEO & AEO Content v1)
  const [slideIdx, setSlideIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  // Product Carousel & Compare
  const [productCat, setProductCat] = useState('All');
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [viewMode, setViewMode] = useState('carousel');
  const [compareIds, setCompareIds] = useState([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [specModal, setSpecModal] = useState(null);

  // 3-Tab Smart Site Tools
  const [toolTab, setToolTab] = useState('calculator');
  const [calcArea, setCalcArea] = useState(600);
  const [calcUnit, setCalcUnit] = useState('sqft');
  const [calcTileSize, setCalcTileSize] = useState('600x600');
  const [calcJoint, setCalcJoint] = useState('3');
  const [calcBed, setCalcBed] = useState('4');

  const [selLocation, setSelLocation] = useState('floor');
  const [selTileType, setSelTileType] = useState('vitrified');
  const [selSubstrate, setSelSubstrate] = useState('concrete');

  const [mixProductId, setMixProductId] = useState('2x-power-vitrified-tile-adhesive');
  const [mixBags, setMixBags] = useState(5);

  // Documents & Territory Checker
  const [docs, setDocs] = useState(INITIAL_DOCS);
  const [docFilter, setDocFilter] = useState('All');
  const [projectCat, setProjectCat] = useState('All');
  const [projectCity, setProjectCity] = useState('All');
  const [territoryPin, setTerritoryPin] = useState('');
  const [territoryStatus, setTerritoryStatus] = useState(null);

  // Dual-Tab Quote & Distributor Form (with OTP & DPDP Act 2023 Consent)
  const [estTab, setEstTab] = useState('quote');
  const [formStep, setFormStep] = useState(1);
  const [formToast, setFormToast] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    city: '',
    product: '2X Power Vitrified Tile Adhesive',
    projectSize: '',
    message: '',
    gst: ''
  });
  const [otpInput, setOtpInput] = useState('');
  const [consentChecked, setConsentChecked] = useState(true);
  const [cookieVisible, setCookieVisible] = useState(true);

  // Scroll listener for sticky header glass effect, progress bar & back-to-top button
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setShowTopBtn(y > 450);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0);

      const sectionIds = ['products', 'solutions', 'about', 'resources', 'dealers', 'faqs'];
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveNav(sectionIds[i] === 'faqs' ? 'support' : sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => setSlideIdx((p) => (p + 1) % 2), 6500);
    return () => clearInterval(timer);
  }, [heroPaused]);

  // Auto-advance interactive 4-step process indicator gently
  useEffect(() => {
    const stepTimer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 4500);
    return () => clearInterval(stepTimer);
  }, []);

  const filteredProducts = useMemo(() => {
    if (productCat === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === productCat);
  }, [productCat]);

  const visibleProducts = useMemo(() => {
    if (viewMode === 'grid' || filteredProducts.length <= 3) return filteredProducts;
    return [0, 1, 2].map((i) => filteredProducts[(carouselIdx + i) % filteredProducts.length]);
  }, [viewMode, filteredProducts, carouselIdx]);

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const comparedProducts = useMemo(
    () => PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  // Global Search
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        products: PRODUCTS.slice(0, 4),
        solutions: SOLUTIONS.slice(0, 2),
        docs: docs.slice(0, 2)
      };
    }
    return {
      products: PRODUCTS.filter(
        (p) => p.name.toLowerCase().includes(q) || p.grade.toLowerCase().includes(q)
      ),
      solutions: SOLUTIONS.filter((s) => s.title.toLowerCase().includes(q)),
      docs: docs.filter((d) => d.title.toLowerCase().includes(q))
    };
  }, [searchQuery, docs]);

  // Coverage Calculator
  const calcOutput = useMemo(() => {
    const rawArea = Math.max(0, Number(calcArea) || 0);
    const areaSqFt = calcUnit === 'sqm' ? rawArea * 10.764 : rawArea;
    const totalKg = Math.round(areaSqFt * 0.14 * Number(calcBed));
    const bags = areaSqFt > 0 ? Math.max(1, Math.ceil(totalKg / 20)) : 0;
    const groutFactor =
      calcTileSize === '300x300' ? 0.03 : calcTileSize === '600x600' ? 0.02 : 0.015;
    const groutKg =
      areaSqFt > 0 ? Math.max(1, Math.ceil(areaSqFt * groutFactor * (Number(calcJoint) / 3))) : 0;
    return { bags, totalKg, groutKg };
  }, [calcArea, calcUnit, calcTileSize, calcJoint, calcBed]);

  // Smart Product Selector
  const selectorOutput = useMemo(() => {
    if (selTileType === 'aac') {
      return {
        product: PRODUCTS.find((p) => p.id === '5x-power-block-fix-adhesive'),
        reason: 'Self-curing mortar for laying AAC blocks and bricks with no separate curing.'
      };
    }
    if (selLocation === 'facade' || selLocation === 'pool' || selTileType === 'granite') {
      return {
        product: PRODUCTS.find((p) => p.id === '6x-power-natural-stone-and-granite-adhesive'),
        reason: 'Made to secure natural stone and granite in high-vibration and demanding areas.'
      };
    }
    if (selSubstrate === 'wood-metal') {
      return {
        product: PRODUCTS.find((p) => p.id === 'pua-superlastic-ultra'),
        reason: 'Versatile flexible adhesive for bonding a wide range of surfaces.'
      };
    }
    if (selTileType === 'mosaic' || selLocation === 'facade') {
      return {
        product: PRODUCTS.find((p) => p.id === '4x-power-tile-and-stone-adhesive'),
        reason: 'Polymer-modified thin-set adhesive for tiles, mosaics and stone indoors and outdoors.'
      };
    }
    if (selTileType === 'marble') {
      return {
        product: PRODUCTS.find((p) => p.id === '4x-power-maxxlite-tile-and-stone-adhesive'),
        reason: 'White Type 3T S1 (C2TE S1) adhesive suited to light-coloured tiles and stone.'
      };
    }
    if (selTileType === 'vitrified') {
      return {
        product: PRODUCTS.find((p) => p.id === '2x-power-vitrified-tile-adhesive'),
        reason: 'Grey polymer-modified adhesive made for vitrified tiles and natural stone flooring.'
      };
    }
    return {
      product: PRODUCTS.find((p) => p.id === '1x-power-tile-adhesive'),
      reason: 'Cement-based tile adhesive for ceramic, terracotta and quarry tiles of standard sizes.'
    };
  }, [selLocation, selTileType, selSubstrate]);

  const mixProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === mixProductId) || PRODUCTS[1],
    [mixProductId]
  );

  const activeProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[0],
    [activeProductId]
  );

  const listingFilteredProducts = useMemo(() => {
    const q = listingSearch.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat = productCat === 'All' || p.category === productCat;
      const matchSuit =
        listingSuitability === 'All' ||
        p.suitabilityTag.toLowerCase().includes(listingSuitability.toLowerCase()) ||
        p.bestFor.toLowerCase().includes(listingSuitability.toLowerCase());
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.quickAnswer.toLowerCase().includes(q) ||
        p.bestFor.toLowerCase().includes(q) ||
        p.grade.toLowerCase().includes(q);
      return matchCat && matchSuit && matchQuery;
    });
  }, [productCat, listingSuitability, listingSearch]);

  const openProductsListing = (cat = 'All') => {
    setProductCat(cat);
    setPageView('products');
    setActiveNav('products');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductDetail = (id) => {
    const found = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
    setActiveProductId(found.id);
    setSelectedPackOption(found.packOptions?.[0] || found.packSize);
    setOpenProdFaqIdx(0);
    setTdsNotice('');
    setPageView('product-detail');
    setActiveNav('products');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredDocs = useMemo(() => {
    if (docFilter === 'All') return docs;
    return docs.filter((d) => d.type === docFilter);
  }, [docs, docFilter]);

  const filteredProjects = useMemo(() => {
    return SUPPLIED_PROJECTS.filter((p) => {
      const matchType = projectCat === 'All' || p.type === projectCat;
      const matchCity = projectCity === 'All' || p.city === projectCity;
      return matchType && matchCity;
    });
  }, [projectCat, projectCity]);

  const handleTerritoryCheck = (e) => {
    e.preventDefault();
    const clean = territoryPin.trim();
    if (clean.length !== 6) {
      setTerritoryStatus({ type: 'error', msg: 'Please enter a valid 6-digit Indian pincode.' });
      return;
    }
    const prefix = Number(clean.slice(0, 2));
    if (prefix === 12 || prefix === 13) {
      setTerritoryStatus({
        type: 'active',
        msg: `Pincode ${clean}: Active Haryana Distribution Zone (Sonipat Plant Dispatch). Direct dealer supply available!`
      });
    } else if (prefix === 30 || prefix === 31) {
      setTerritoryStatus({
        type: 'active',
        msg: `Pincode ${clean}: Active Rajasthan Distribution Zone (Behror Plant Dispatch). Direct dealer supply available!`
      });
    } else if (prefix === 11) {
      setTerritoryStatus({
        type: 'active',
        msg: `Pincode ${clean}: Active Delhi NCR Distribution Zone. Same-day dealer dispatch available!`
      });
    } else if (prefix >= 20 && prefix <= 28) {
      setTerritoryStatus({
        type: 'active',
        msg: `Pincode ${clean}: Active Uttar Pradesh Distribution Zone. Authorized dealers & direct supply available!`
      });
    } else if (prefix >= 14 && prefix <= 16) {
      setTerritoryStatus({
        type: 'active',
        msg: `Pincode ${clean}: Active Punjab Distribution Zone. Authorized dealers & direct supply available!`
      });
    } else {
      setTerritoryStatus({
        type: 'open',
        msg: `Pincode ${clean}: Open Territory for Authorized Fasten Distributor Appointment! Apply below.`
      });
    }
  };

  const scrollTo = (id, navKey) => {
    setMobileMenuOpen(false);
    if (navKey) setActiveNav(navKey);
    if (id === 'top') {
      setPageView('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (pageView !== 'home') {
      setPageView('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentSlide = t.slides[slideIdx % t.slides.length];
  const heroBags = [
    PRODUCTS.find((p) => p.id === '2x-power-vitrified-tile-adhesive'),
    PRODUCTS.find((p) => p.id === '4x-power-tile-and-stone-adhesive'),
    PRODUCTS.find((p) => p.id === '6x-power-natural-stone-and-granite-adhesive')
  ].filter(Boolean);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] antialiased selection:bg-[#ffcb0f] selection:text-[#1d1d1f] pb-24 md:pb-0"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Google Fonts Poppins (Exclusive Site-Wide Font Family) + Apple HIG Motion & Surface Tokens */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap');
        html, body, *, *::before, *::after, svg, svg text, input, select, textarea, button {
          font-family: 'Poppins', sans-serif !important;
        }

        :root {
          --apple-canvas: #F5F5F7;
          --apple-tile: #FFFFFF;
          --apple-ink: #1D1D1F;
          --apple-muted: #6E6E73;
          --fasten-yellow: #FFCB0F;
        }

        .apple-glass {
          background: rgba(255, 255, 255, 0.82);
          backdrop-filter: saturate(180%) blur(20px);
          -webkit-backdrop-filter: saturate(180%) blur(20px);
        }

        .apple-bento {
          background: #FFFFFF;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.04);
          transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1),
                      box-shadow 0.4s cubic-bezier(0.25, 1, 0.5, 1),
                      border-color 0.3s ease;
        }
        .apple-bento:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 38px rgba(0, 0, 0, 0.08);
          border-color: rgba(255, 203, 15, 0.7);
        }

        @keyframes kenBurns {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        @keyframes floatRev {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(7px); }
        }
        @keyframes bellRing {
          0%, 100% { transform: rotate(0deg); }
          15% { transform: rotate(14deg); }
          30% { transform: rotate(-12deg); }
          45% { transform: rotate(10deg); }
          60% { transform: rotate(-8deg); }
          75% { transform: rotate(4deg); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255, 203, 15, 0.55); }
          50% { box-shadow: 0 0 0 12px rgba(255, 203, 15, 0); }
        }
        @keyframes marchDash {
          to { stroke-dashoffset: -48; }
        }
        @keyframes heroUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes wordReveal {
          0% { opacity: 0; transform: translateY(22px) scale(0.96); filter: blur(4px); }
          100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        @keyframes goldShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes tileGridDrift {
          0% { transform: translate3d(0px, 0px, 0); }
          100% { transform: translate3d(64px, 64px, 0); }
        }
        @keyframes tileSheen {
          0% { transform: translateX(-100%) skewX(-18deg); opacity: 0; }
          30% { opacity: 0.55; }
          60% { opacity: 0.25; }
          100% { transform: translateX(180%) skewX(-18deg); opacity: 0; }
        }
        @keyframes tileFloatA {
          0%, 100% { transform: translateY(0px) rotate(12deg); }
          50% { transform: translateY(-14px) rotate(18deg); }
        }
        @keyframes tileFloatB {
          0%, 100% { transform: translateY(0px) rotate(-8deg); }
          50% { transform: translateY(12px) rotate(-3deg); }
        }
        @keyframes tileFloatC {
          0%, 100% { transform: translateY(0px) rotate(24deg) scale(1); }
          50% { transform: translateY(-10px) rotate(30deg) scale(1.06); }
        }
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .animate-ken-burns { animation: kenBurns 11s ease-out forwards; }
        .animate-float-slow { animation: floatSlow 4.2s ease-in-out infinite; }
        .animate-float-rev { animation: floatRev 4.8s ease-in-out infinite; }
        .animate-bell-ring { animation: bellRing 2.4s ease-in-out infinite; transform-origin: center; }
        .animate-spin-slow { animation: spinSlow 9s linear infinite; }
        .animate-pulse-glow { animation: pulseGlow 2.4s infinite; }
        .animate-march-dash { animation: marchDash 2s linear infinite; }
        .animate-hero-1 { animation: heroUp 0.5s ease-out both; }
        .animate-hero-2 { animation: heroUp 0.6s 0.1s ease-out both; }
        .animate-hero-3 { animation: heroUp 0.65s 0.2s ease-out both; }

        .typo-word-reveal {
          animation: wordReveal 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .typo-gold-shimmer {
          background: linear-gradient(95deg, #ffcb0f 0%, #fff3b0 45%, #f59e0b 75%, #ffcb0f 100%);
          background-size: 220% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: wordReveal 0.65s cubic-bezier(0.22, 1, 0.36, 1) both, goldShimmer 4.5s ease-in-out infinite;
        }
        .typo-underline-draw {
          position: relative;
          display: inline-block;
        }
        .typo-underline-draw::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 0%;
          height: 2.5px;
          border-radius: 9999px;
          background: linear-gradient(90deg, #ffcb0f, #d99b00);
          transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .group:hover .typo-underline-draw::after,
        .typo-underline-draw:hover::after {
          width: 100%;
        }

        /* Animated Architectural Ceramic Tile-Grid Textures */
        .tile-grid-drift-white {
          background-image:
            linear-gradient(to right, rgba(28, 28, 28, 0.048) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(28, 28, 28, 0.048) 1px, transparent 1px),
            radial-gradient(circle at 0 0, rgba(255, 203, 15, 0.22) 1.5px, transparent 1.5px);
          background-size: 64px 64px, 64px 64px, 64px 64px;
          animation: tileGridDrift 22s linear infinite;
        }
        .tile-grid-drift-light {
          background-image:
            linear-gradient(to right, rgba(28, 28, 28, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(28, 28, 28, 0.04) 1px, transparent 1px),
            linear-gradient(135deg, rgba(255, 203, 15, 0.04) 25%, transparent 25%);
          background-size: 64px 64px, 64px 64px, 128px 128px;
          animation: tileGridDrift 28s linear infinite reverse;
        }
        .tile-sheen-sweep::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 42%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 203, 15, 0.09), rgba(255, 255, 255, 0.45), transparent);
          animation: tileSheen 10s ease-in-out infinite;
        }
        .tile-float-a { animation: tileFloatA 7s ease-in-out infinite; }
        .tile-float-b { animation: tileFloatB 8.5s ease-in-out infinite; }
        .tile-float-c { animation: tileFloatC 6.5s ease-in-out infinite; }

        .marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeScroll 28s linear infinite;
        }
        .marquee-wrap:hover .marquee-track {
          animation-play-state: paused;
        }

        .btn-shimmer {
          position: relative;
          overflow: hidden;
        }
        .btn-shimmer::after {
          content: '';
          position: absolute;
          top: 0;
          left: -120%;
          width: 70%;
          height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.55), transparent);
          transition: left 0.6s ease;
        }
        .btn-shimmer:hover::after {
          left: 140%;
        }

        .tile-studio-bg {
          background-color: #f4efe6;
          background-image:
            linear-gradient(rgba(28, 28, 28, 0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(28, 28, 28, 0.045) 1px, transparent 1px),
            radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.95) 0%, rgba(235, 226, 212, 0.85) 100%);
          background-size: 26px 26px, 26px 26px, 100% 100%;
        }
      `}</style>

      {/* ====================================================================
          1. TOP UTILITY BAR (APPLE DARK VIBRANCY BAR + EN/हिंदी SWITCHER)
         ==================================================================== */}
      <div className="bg-[#1d1d1f] text-[#d2d2d7] text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={`tel:${HELPLINE_TEL}`}
              className="inline-flex items-center gap-1.5 text-[#ffcb0f] font-semibold hover:underline"
            >
              <Phone className="w-3.5 h-3.5 animate-bell-ring" />
              <span>Helpline: {HELPLINE_DISPLAY}</span>
            </a>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#d2d2d7]">
              <Clock className="w-3.5 h-3.5 text-[#ffcb0f] animate-spin-slow" />
              Mon – Sat: 7:00 AM – 5:00 PM
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[#a1a1a6]">
              <MapPin className="w-3.5 h-3.5 text-[#ffcb0f]" />
              Sonipat (Haryana) & Behror (Rajasthan)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openProductsListing('All')}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffcb0f]/15 hover:bg-[#ffcb0f] text-[#ffcb0f] hover:text-[#1d1d1f] text-[11px] font-semibold transition-colors"
            >
              <Layers className="w-3 h-3" />
              <span>All 14 Products</span>
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-medium transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-[#ffcb0f]" />
              <span>Search Products & TDS</span>
            </button>
            <div className="inline-flex items-center bg-white/10 rounded-full p-0.5 border border-white/15">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all ${
                  lang === 'en' ? 'bg-[#ffcb0f] text-[#1d1d1f]' : 'text-[#d2d2d7]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all ${
                  lang === 'hi' ? 'bg-[#ffcb0f] text-[#1d1d1f]' : 'text-[#d2d2d7]'
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          2. APPLE-STYLE FROSTED GLASS NAVIGATION HEADER
         ==================================================================== */}
      <header
        className={`sticky top-0 z-40 apple-glass transition-all duration-300 ${
          scrolled
            ? 'shadow-[0_8px_30px_rgba(0,0,0,0.06)] border-b border-black/[0.08]'
            : 'border-b border-black/[0.05]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollTo('top', 'home')}
            className="inline-flex items-center py-1.5 px-1 rounded-2xl focus:outline-none"
          >
            <FastenLogo />
          </button>

          <nav className="hidden lg:flex items-center gap-1 bg-[#f5f5f7] p-1 rounded-full border border-black/[0.05]">
            {[
              ['top', 'home', 'Home'],
              ['products-page', 'products', t.nav.products],
              ['solutions', 'solutions', t.nav.solutions],
              ['dealers', 'dealers', t.nav.dealers],
              ['resources', 'resources', t.nav.resources],
              ['faqs', 'support', t.nav.support],
              ['about', 'about', t.nav.about]
            ].map(([id, key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() =>
                  id === 'products-page' ? openProductsListing('All') : scrollTo(id, key)
                }
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  (id === 'products-page' && pageView !== 'home') ||
                  (id === 'top' && pageView === 'home' && activeNav === 'home') ||
                  (pageView === 'home' && activeNav === key && id !== 'products-page')
                    ? 'bg-white text-[#1d1d1f] shadow-sm'
                    : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Global search"
              className="sm:hidden w-11 h-11 rounded-full bg-[#f5f5f7] text-[#1d1d1f] flex items-center justify-center"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('enquiry', 'contact')}
              className="btn-shimmer hidden sm:inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-[#1d1d1f] hover:bg-[#ffcb0f] text-white hover:text-[#1d1d1f] text-xs font-semibold transition-colors shadow-sm"
            >
              <span>{t.nav.contact}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden w-11 h-11 rounded-full bg-[#ffcb0f] text-[#1d1d1f] flex items-center justify-center shadow"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Live Scroll Progress Indicator */}
        <div className="w-full h-[2px] bg-black/[0.04] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#ffcb0f] via-[#f59e0b] to-[#1d1d1f] transition-all duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-xl">
            {[
              ['top', 'home', 'Home'],
              ['products-page', 'products', `${t.nav.products} (All 14)`],
              ['solutions', 'solutions', t.nav.solutions],
              ['dealers', 'dealers', t.nav.dealers],
              ['resources', 'resources', t.nav.resources],
              ['faqs', 'support', t.nav.support],
              ['about', 'about', t.nav.about],
              ['enquiry', 'contact', t.nav.contact]
            ].map(([id, key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() =>
                  id === 'products-page' ? openProductsListing('All') : scrollTo(id, key)
                }
                className="w-full text-left px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#1c1c1c] hover:bg-[#ffcb0f]/25"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ====================================================================
          VIEW ROUTER: PRODUCTS LISTING (/products/) & PRODUCT DETAIL (PR-01)
         ==================================================================== */}
      {pageView === 'products' && (
        <main className="relative overflow-hidden bg-[#f7f7f7] min-h-screen pb-20">
          <AnimatedTileBackdrop variant="light" />

          {/* Dark Industrial Page Header */}
          <div className="relative z-10 bg-[#1c1c1c] text-white py-14 lg:py-18 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
              {/* BreadcrumbList */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400">
                <button
                  type="button"
                  onClick={() => scrollTo('top', 'home')}
                  className="hover:text-[#ffcb0f] transition-colors"
                >
                  Home
                </button>
                <span>/</span>
                <span className="text-[#ffcb0f] font-semibold">Products</span>
              </nav>

              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-3">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffcb0f]/15 text-[#ffcb0f] border border-[#ffcb0f]/30 text-[11px] font-semibold uppercase tracking-wider">
                    <Layers className="w-3.5 h-3.5" />
                    Complete 14-Product Range • /products/
                  </span>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-white">
                    Fasten Products: Tile Adhesives, Grouts and Stone Care
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
                    Choose by what you are fixing. Fasten Power adhesives cover ceramic,
                    vitrified, natural stone and AAC block work. Our grouts and epoxy grouts
                    finish the joints, and Shine Care keeps tiles and granite clean. Not sure?
                    Use the Product Selector or ask an expert.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setToolTab('selector');
                      scrollTo('tools', 'resources');
                    }}
                    className="btn-shimmer px-5 py-3 rounded-full bg-[#ffcb0f] text-[#1c1c1c] text-xs font-bold inline-flex items-center gap-2 shadow-lg"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    Use Product Selector
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('enquiry', 'contact')}
                    className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold"
                  >
                    Ask an Expert
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Filters & Search Bar */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
            <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-md space-y-4">
              <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={listingSearch}
                    onChange={(e) => setListingSearch(e.target.value)}
                    placeholder="Search by product name, tile type (ceramic, vitrified, granite, AAC), or grade (C2TE, S1)..."
                    className="w-full h-11 pl-11 pr-4 rounded-2xl bg-[#f7f7f7] border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#ffcb0f]"
                  />
                </div>
                <select
                  value={listingSuitability}
                  onChange={(e) => setListingSuitability(e.target.value)}
                  className="h-11 px-4 rounded-2xl bg-[#f7f7f7] border border-slate-200 text-xs font-semibold"
                >
                  <option value="All">All Applications & Surfaces</option>
                  <option value="Ceramic">Ceramic & Terracotta</option>
                  <option value="Vitrified">Vitrified & Porcelain</option>
                  <option value="Stone">Natural Stone & Granite</option>
                  <option value="AAC">AAC Blocks & Bricks</option>
                  <option value="Outdoor">Indoor & Outdoor</option>
                  <option value="Wet">Wet Areas / Bathrooms</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap gap-2">
                  {[
                    'All',
                    'Tile & Stone Adhesives',
                    'Epoxy & Grouts',
                    'Admixtures',
                    'Cleaners & Care'
                  ].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setProductCat(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                        productCat === cat
                          ? 'bg-[#1c1c1c] text-[#ffcb0f] shadow'
                          : 'bg-[#f7f7f7] text-slate-600 border border-slate-200 hover:border-[#ffcb0f]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  Showing {listingFilteredProducts.length} of {PRODUCTS.length} products
                </span>
              </div>
            </div>

            {/* Compare Bar */}
            {compareIds.length > 0 && (
              <div className="bg-[#1c1c1c] text-white rounded-3xl px-5 py-4 flex flex-wrap items-center justify-between gap-4 shadow-xl">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-[#ffcb0f] uppercase">
                    Compare ({compareIds.length}/3):
                  </span>
                  {comparedProducts.map((p) => (
                    <span
                      key={p.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold"
                    >
                      {p.name}
                      <button
                        type="button"
                        onClick={() => toggleCompare(p.id)}
                        className="hover:text-[#ffcb0f]"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCompareIds([])}
                    className="px-4 py-2 rounded-full bg-white/10 text-xs font-semibold"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    disabled={compareIds.length < 2}
                    onClick={() => setCompareModalOpen(true)}
                    className="px-5 py-2 rounded-full bg-[#ffcb0f] disabled:opacity-40 text-[#1c1c1c] text-xs font-bold"
                  >
                    Compare Side-by-Side
                  </button>
                </div>
              </div>
            )}

            {/* 14-Product Listing Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {listingFilteredProducts.map((product) => {
                const isCompared = compareIds.includes(product.id);
                return (
                  <TiltCard key={product.id} className="h-full rounded-3xl">
                    <div className="group h-full bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-2xl hover:border-[#ffcb0f] transition-all duration-300 overflow-hidden flex flex-col">
                      <button
                        type="button"
                        onClick={() => openProductDetail(product.id)}
                        className="relative h-64 w-full tile-studio-bg flex items-center justify-center pt-12 pb-5 px-5 overflow-hidden border-b border-slate-100 text-left"
                      >
                        <span
                          className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider text-white shadow z-10"
                          style={{ backgroundColor: product.color }}
                        >
                          {product.grade}
                        </span>
                        <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#1c1c1c] text-[#ffcb0f] text-[10px] font-semibold uppercase shadow z-10">
                          {product.packSize}
                        </span>
                        <div className="group-hover:scale-105 transition-transform duration-300">
                          <FastenBagVisual product={product} className="w-32 h-44" />
                        </div>
                      </button>

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-[#8a6500] uppercase tracking-wider">
                              {product.category}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleCompare(product.id)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-semibold inline-flex items-center gap-1 ${
                                isCompared
                                  ? 'bg-[#ffcb0f] text-[#1c1c1c]'
                                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                              }`}
                            >
                              <Scale className="w-3 h-3" />
                              {isCompared ? 'Compared' : '+ Compare'}
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => openProductDetail(product.id)}
                            className="text-left block"
                          >
                            <h2 className="typo-underline-draw text-base sm:text-lg font-semibold text-[#1c1c1c] group-hover:text-[#c99200] transition-colors">
                              {product.name}
                            </h2>
                          </button>

                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {product.quickAnswer}
                          </p>

                          <div className="pt-1 text-[11px] text-slate-500">
                            <strong className="text-[#1c1c1c]">Best for:</strong> {product.bestFor}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => openProductDetail(product.id)}
                            className="btn-shimmer flex-1 py-2.5 px-4 rounded-full bg-[#1c1c1c] hover:bg-[#ffcb0f] text-white hover:text-[#1c1c1c] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <span>View Product Page</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <a
                            href={getWhatsAppUrl(
                              `Hello Fasten Chemicals, please share TDS & dealer price for ${product.name}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp enquiry for ${product.name}`}
                            className="w-10 h-10 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </main>
      )}

      {pageView === 'product-detail' && activeProduct && (
        <main className="relative overflow-hidden bg-[#f7f7f7] min-h-screen pb-20">
          <AnimatedTileBackdrop variant="light" />

          {/* Top Breadcrumb Bar */}
          <div className="relative z-10 bg-[#1c1c1c] text-white py-4 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <button
                  type="button"
                  onClick={() => scrollTo('top', 'home')}
                  className="hover:text-[#ffcb0f] transition-colors"
                >
                  Home
                </button>
                <span>/</span>
                <button
                  type="button"
                  onClick={() => openProductsListing('All')}
                  className="hover:text-[#ffcb0f] transition-colors"
                >
                  Products
                </button>
                <span>/</span>
                <button
                  type="button"
                  onClick={() => openProductsListing(activeProduct.category)}
                  className="hover:text-[#ffcb0f] transition-colors"
                >
                  {activeProduct.category}
                </button>
                <span>/</span>
                <span className="text-[#ffcb0f] font-semibold">{activeProduct.name}</span>
              </nav>

              <button
                type="button"
                onClick={() => openProductsListing('All')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#ffcb0f]"
              >
                <ChevronLeft className="w-4 h-4" />
                Back to All Products
              </button>
            </div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
            {/* Hero Product Presentation (PR-01) */}
            <div className="rounded-3xl bg-white border border-slate-200 shadow-xl p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-start">
              {/* Product Bag Visual Studio */}
              <div className="lg:col-span-5 space-y-4">
                <div className="relative rounded-3xl tile-studio-bg border border-slate-200 p-8 flex items-center justify-center min-h-[340px] group overflow-hidden">
                  <span
                    className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white shadow"
                    style={{ backgroundColor: activeProduct.color }}
                  >
                    {activeProduct.grade}
                  </span>
                  <span className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[#1c1c1c] text-[#ffcb0f] text-[11px] font-bold shadow">
                    {selectedPackOption || activeProduct.packSize}
                  </span>
                  <div className="animate-float-slow group-hover:scale-110 transition-transform duration-500">
                    <FastenBagVisual product={activeProduct} className="w-48 h-64 sm:w-52 sm:h-72" />
                  </div>
                </div>

                {/* Quick Product Switcher Pills */}
                <div className="rounded-2xl bg-[#f7f7f7] border border-slate-200 p-3.5">
                  <div className="text-[11px] font-semibold text-slate-500 mb-2">
                    Switch Product Quickly:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {PRODUCTS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => openProductDetail(p.id)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                          p.id === activeProduct.id
                            ? 'bg-[#1c1c1c] text-[#ffcb0f]'
                            : 'bg-white text-slate-600 border border-slate-200 hover:border-[#ffcb0f]'
                        }`}
                      >
                        {p.powerCode === '1X' ||
                        p.powerCode === '2X' ||
                        p.powerCode === '3X' ||
                        p.powerCode === '4X' ||
                        p.powerCode === '5X' ||
                        p.powerCode === '6X'
                          ? p.name.replace(' Tile Adhesive', '').replace(' Adhesive', '')
                          : p.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Product Copy, Quick Answer, Pack & Colour, and 4 Action Buttons */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#ffcb0f]/20 text-[#8a6500] text-[11px] font-bold uppercase tracking-wider">
                      {activeProduct.category}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{activeProduct.url}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#1c1c1c] leading-tight">
                    {activeProduct.h1}
                  </h1>
                </div>

                {/* Answer-First Quick Answer Box */}
                <div className="rounded-2xl bg-[#1c1c1c] text-white p-5 border border-[#ffcb0f]/35 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#ffcb0f]">
                    Quick Answer
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {activeProduct.quickAnswer}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeProduct.overview}
                </p>

                {/* Best For, Pack Size & Colour */}
                <div className="grid sm:grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-[#f7f7f7] border border-slate-200 p-4">
                    <div className="text-[11px] font-semibold text-slate-500">Best For</div>
                    <div className="text-xs sm:text-sm font-semibold text-[#1c1c1c] mt-1">
                      {activeProduct.bestFor}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#f7f7f7] border border-slate-200 p-4">
                    <div className="text-[11px] font-semibold text-slate-500">Pack Size</div>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {(activeProduct.packOptions || [activeProduct.packSize]).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedPackOption(opt)}
                          className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                            (selectedPackOption || activeProduct.packOptions?.[0]) === opt
                              ? 'bg-[#ffcb0f] text-[#1c1c1c]'
                              : 'bg-white border border-slate-200 text-slate-700'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#f7f7f7] border border-slate-200 p-4">
                    <div className="text-[11px] font-semibold text-slate-500">Colour</div>
                    <div className="text-xs sm:text-sm font-semibold text-[#1c1c1c] mt-1 flex items-center gap-2">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0"
                        style={{
                          backgroundColor:
                            activeProduct.colour === 'White'
                              ? '#ffffff'
                              : activeProduct.colour === 'Grey'
                              ? '#64748b'
                              : '#ffcb0f'
                        }}
                      />
                      {activeProduct.colour}
                    </div>
                  </div>
                </div>

                {/* Standard Call-To-Action Block (PR-01 & Section 12.1) */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollTo('dealers', 'dealers')}
                    className="btn-shimmer px-6 py-3.5 rounded-full bg-[#ffcb0f] hover:bg-[#f5b800] text-[#1c1c1c] text-xs font-bold inline-flex items-center gap-2 shadow-md"
                  >
                    <MapPin className="w-4 h-4" />
                    Find a Dealer
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFormState((prev) => ({ ...prev, product: activeProduct.name }));
                      scrollTo('enquiry', 'contact');
                    }}
                    className="px-6 py-3.5 rounded-full bg-[#1c1c1c] hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-2"
                  >
                    <Users className="w-4 h-4 text-[#ffcb0f]" />
                    Ask an Expert
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSampleSent(false);
                      setSampleModalProduct(activeProduct);
                    }}
                    className="px-5 py-3.5 rounded-full bg-[#f7f7f7] hover:bg-[#ffcb0f]/25 text-[#1c1c1c] border border-slate-300 text-xs font-semibold inline-flex items-center gap-2"
                  >
                    <Package className="w-4 h-4 text-[#8a6500]" />
                    Request Sample
                  </button>
                  <a
                    href={getWhatsAppUrl(
                      `Hello Fasten Chemicals, I would like TDS & dealer details for ${activeProduct.name} (${selectedPackOption || activeProduct.packSize}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Key Benefits & How to Apply (5 Steps) */}
            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
                <span className="px-3 py-1 rounded-full bg-[#ffcb0f]/20 text-[#8a6500] text-[11px] font-bold uppercase">
                  Key Benefits
                </span>
                <h2 className="text-xl font-semibold text-[#1c1c1c]">
                  Why Use {activeProduct.name}
                </h2>
                <ul className="space-y-3">
                  {activeProduct.keyBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#d99b00] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
                <span className="px-3 py-1 rounded-full bg-[#1c1c1c] text-[#ffcb0f] text-[11px] font-bold uppercase">
                  How to Apply
                </span>
                <h2 className="text-xl font-semibold text-[#1c1c1c]">
                  Application Steps for Best Results
                </h2>
                <ol className="space-y-3">
                  {activeProduct.howToApply.map((stepText, idx) => (
                    <li key={stepText} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                      <span className="w-6 h-6 rounded-full bg-[#ffcb0f] text-[#1c1c1c] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{stepText}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Technical Attributes & TDS / SDS Downloads */}
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-[#1c1c1c]">
                      Technical Attributes (TDS Reference)
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Always confirm site-specific ratios and limits on the official Technical Data Sheet.
                    </p>
                  </div>
                </div>
                <table className="w-full text-left text-xs sm:text-sm">
                  <tbody className="divide-y divide-slate-100">
                    {activeProduct.techSpecs.map((spec) => (
                      <tr key={spec.label} className="hover:bg-slate-50">
                        <td className="py-3.5 px-6 font-semibold text-slate-600 w-2/5">
                          {spec.label}
                        </td>
                        <td className="py-3.5 px-6 font-semibold text-[#1c1c1c]">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-4 rounded-3xl bg-[#1c1c1c] text-white p-6 space-y-4 shadow-xl">
                <div className="text-xs font-bold uppercase tracking-wider text-[#ffcb0f]">
                  Technical Documentation
                </div>
                <h3 className="text-lg font-semibold">Download TDS & SDS</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Download the Technical Data Sheet (TDS) and Safety Data Sheet (SDS) for{' '}
                  {activeProduct.name}.
                </p>
                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setTdsNotice(
                        `TDS request logged for ${activeProduct.name}. Our technical desk is also available on WhatsApp (${HELPLINE_DISPLAY}) for immediate PDF sharing.`
                      )
                    }
                    className="btn-shimmer w-full py-3 px-4 rounded-2xl bg-[#ffcb0f] text-[#1c1c1c] text-xs font-bold flex items-center justify-between"
                  >
                    <span>Download Product TDS (PDF)</span>
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setTdsNotice(
                        `SDS safety sheet queued for ${activeProduct.name}. Contact ${COMPANY_EMAIL} or WhatsApp for batch certificates.`
                      )
                    }
                    className="w-full py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center justify-between"
                  >
                    <span>Download Safety Data Sheet (SDS)</span>
                    <FileText className="w-4 h-4 text-[#ffcb0f]" />
                  </button>
                </div>
                {tdsNotice && (
                  <div className="rounded-2xl bg-emerald-500/20 border border-emerald-400/30 p-3 text-[11px] text-emerald-200 leading-relaxed">
                    {tdsNotice}
                  </div>
                )}
              </div>
            </div>

            {/* Product FAQs */}
            {activeProduct.faqs && activeProduct.faqs.length > 0 && (
              <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                <h2 className="text-xl font-semibold text-[#1c1c1c]">
                  Frequently Asked Questions — {activeProduct.name}
                </h2>
                <div className="space-y-3">
                  {activeProduct.faqs.map((faq, idx) => {
                    const isOpen = openProdFaqIdx === idx;
                    return (
                      <div
                        key={faq.q}
                        className={`rounded-2xl border transition-all ${
                          isOpen
                            ? 'bg-[#f7f7f7] border-[#ffcb0f]'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenProdFaqIdx(isOpen ? -1 : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                        >
                          <span className="text-sm font-semibold text-[#1c1c1c]">{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Why Fasten One-Liner (Section 12.1) */}
            <div className="rounded-3xl bg-[#ffcb0f]/20 border border-[#ffcb0f]/50 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#1c1c1c] text-[#ffcb0f] flex items-center justify-center shrink-0">
                <Factory className="w-5 h-5" />
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#1c1c1c] leading-relaxed">
                <strong>Why Fasten:</strong> {WHY_FASTEN_PRODUCT_LINE}
              </p>
            </div>

            {/* Related Products */}
            {activeProduct.relatedIds && activeProduct.relatedIds.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-[#1c1c1c]">Related Products</h2>
                  <button
                    type="button"
                    onClick={() => openProductsListing('All')}
                    className="text-xs font-bold text-[#8a6500] hover:text-[#1c1c1c] inline-flex items-center gap-1"
                  >
                    Browse All 14 Products <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activeProduct.relatedIds
                    .map((rid) => PRODUCTS.find((p) => p.id === rid))
                    .filter(Boolean)
                    .map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => openProductDetail(rel.id)}
                        className="group text-left rounded-3xl bg-white border border-slate-200 hover:border-[#ffcb0f] shadow-sm hover:shadow-xl p-5 flex items-center gap-4 transition-all"
                      >
                        <FastenBagVisual product={rel} className="w-20 h-28 shrink-0" />
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase text-[#8a6500]">
                            {rel.packSize}
                          </span>
                          <h3 className="text-sm font-semibold text-[#1c1c1c] group-hover:text-[#c99200]">
                            {rel.name}
                          </h3>
                          <p className="text-xs text-slate-500 line-clamp-2">{rel.bestFor}</p>
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            )}
          </div>
        </main>
      )}

      {pageView === 'home' && (
        <>
          {/* ====================================================================
              3. HERO SLIDER (KEN BURNS TILING PHOTO + 3D FLOATING PRODUCT BAGS)
             ==================================================================== */}
          <section
            className="relative overflow-hidden bg-[#1c1c1c] text-white"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
          >
            <div className="absolute inset-0">
              <SafeImage
                key={slideIdx}
                src={currentSlide.image}
                alt={currentSlide.title}
                className="w-full h-full object-cover animate-ken-burns opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/95 via-[#1c1c1c]/80 to-[#ffcb0f]/25" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 lg:pt-20 lg:pb-14 grid lg:grid-cols-12 gap-10 items-center">
              {/* Left Hero Copy & Interactive CTA Buttons */}
              <div className="lg:col-span-7 space-y-6">
                <span className="animate-hero-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ffcb0f]/15 text-[#ffcb0f] border border-[#ffcb0f]/30 text-xs font-semibold tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                  {currentSlide.badge}
                </span>

                <InteractiveHeroTitle key={slideIdx} text={currentSlide.title} />

                <p className="animate-hero-2 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  {currentSlide.subtitle}
                </p>

                <div className="animate-hero-3 flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      currentSlide.ctaPrimaryTarget === 'products'
                        ? openProductsListing('All')
                        : scrollTo(currentSlide.ctaPrimaryTarget, currentSlide.ctaPrimaryTarget)
                    }
                    className="btn-shimmer px-7 py-3.5 rounded-full bg-[#ffcb0f] hover:bg-[#f5b800] text-[#1c1c1c] text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-lg shadow-[#ffcb0f]/20 transition-all"
                  >
                    <span>{currentSlide.ctaPrimary}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      scrollTo(currentSlide.ctaSecondaryTarget, currentSlide.ctaSecondaryTarget)
                    }
                    className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 backdrop-blur-sm transition-all"
                  >
                    <span>{currentSlide.ctaSecondary}</span>
                  </button>
                </div>
              </div>

              {/* 3D Floating Fasten 20kg Bags Showcase (Interactive Click-to-Inspect) */}
              <div className="lg:col-span-5 hidden sm:flex items-center justify-center relative py-6">
                <div className="absolute w-72 h-72 rounded-full bg-[#ffcb0f]/25 blur-3xl pointer-events-none" />
                <div className="relative flex items-end justify-center">
                  {heroBags[0] && (
                    <button
                      type="button"
                      onClick={() => setSpecModal(heroBags[0])}
                      className="group/bag relative animate-float-rev -mr-5 z-10 scale-90 hover:scale-100 hover:z-30 transition-transform duration-300 focus:outline-none"
                    >
                      <span className="opacity-0 group-hover/bag:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full bg-[#ffcb0f] text-[#1c1c1c] text-[10px] font-bold shadow-md">
                        2X Vitrified • Inspect
                      </span>
                      <FastenBagVisual product={heroBags[0]} className="w-32 h-44" />
                    </button>
                  )}
                  {heroBags[1] && (
                    <button
                      type="button"
                      onClick={() => setSpecModal(heroBags[1])}
                      className="group/bag relative animate-float-slow z-20 hover:scale-105 hover:z-30 transition-transform duration-300 focus:outline-none"
                    >
                      <span className="opacity-0 group-hover/bag:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full bg-[#ffcb0f] text-[#1c1c1c] text-[10px] font-bold shadow-md">
                        4X Maxxgrip S2 • Inspect
                      </span>
                      <FastenBagVisual product={heroBags[1]} className="w-40 h-56" />
                    </button>
                  )}
                  {heroBags[2] && (
                    <button
                      type="button"
                      onClick={() => setSpecModal(heroBags[2])}
                      className="group/bag relative animate-float-rev -ml-5 z-10 scale-90 hover:scale-100 hover:z-30 transition-transform duration-300 focus:outline-none"
                    >
                      <span className="opacity-0 group-hover/bag:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full bg-[#ffcb0f] text-[#1c1c1c] text-[10px] font-bold shadow-md">
                        6X Maxiflax S2 • Inspect
                      </span>
                      <FastenBagVisual product={heroBags[2]} className="w-32 h-44" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Hero Slider Controls */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 lg:pb-20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {t.slides.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      slideIdx === idx
                        ? 'w-8 bg-[#ffcb0f]'
                        : 'w-2.5 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((p) => (p - 1 + t.slides.length) % t.slides.length)
                  }
                  aria-label="Previous slide"
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#ffcb0f] text-white hover:text-[#1d1d1f] border border-white/20 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((p) => (p + 1) % t.slides.length)}
                  aria-label="Next slide"
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#ffcb0f] text-white hover:text-[#1d1d1f] border border-white/20 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </section>

          {/* ====================================================================
              3B. APPLE-STYLE QUICK-TASK DOCK (EFFORTLESS 1-TAP NAVIGATION)
             ==================================================================== */}
          <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7">
            <div className="apple-glass rounded-[28px] border border-black/[0.08] shadow-[0_14px_40px_rgba(0,0,0,0.08)] p-2.5 sm:p-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {[
                {
                  label: '1-Tap Job Matcher',
                  sub: 'Pick tile & surface',
                  icon: Sparkles,
                  action: () => scrollTo('fasten-yellow-concierge', 'products')
                },
                {
                  label: 'Bag Calculator',
                  sub: 'Sq.ft to 20kg bags',
                  icon: Calculator,
                  action: () => {
                    setToolTab('calculator');
                    scrollTo('tools', 'resources');
                  }
                },
                {
                  label: 'All 14 Products',
                  sub: 'Adhesives & Grouts',
                  icon: Layers,
                  action: () => openProductsListing('All')
                },
                {
                  label: 'Find a Dealer',
                  sub: 'Check by pincode',
                  icon: MapPin,
                  action: () => scrollTo('dealers', 'dealers')
                },
                {
                  label: 'Ask an Expert',
                  sub: 'Site & TDS help',
                  icon: Phone,
                  action: () => scrollTo('enquiry', 'contact')
                }
              ].map((item) => {
                const IconComp = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.action}
                    className="group min-h-[52px] px-3.5 py-2.5 rounded-[20px] bg-white/90 hover:bg-[#ffcb0f] border border-black/[0.05] text-left flex items-center gap-3 transition-all duration-300"
                  >
                    <span className="w-9 h-9 rounded-xl bg-[#f5f5f7] group-hover:bg-[#1d1d1f] text-[#1d1d1f] group-hover:text-[#ffcb0f] flex items-center justify-center shrink-0 transition-colors">
                      <IconComp className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#1d1d1f] truncate">
                        {item.label}
                      </div>
                      <div className="text-[10px] text-[#6e6e73] group-hover:text-[#1d1d1f]/80 truncate">
                        {item.sub}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ====================================================================
              4. KINETIC SPECIFICATION MARQUEE RIBBON
             ==================================================================== */}
          <div className="marquee-wrap mt-8 bg-[#1d1d1f] text-white py-3 overflow-hidden text-xs font-medium tracking-wide">
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-8 pr-8">
                  {[
                    'IS 15477:2019 Certified Tile Adhesives',
                    'GreenPro Certified Eco-Friendly Formulations',
                    '1X to 6X Power Range for Ceramic, Vitrified & Stone',
                    'Stain-Free 2C & 3C Epoxy Tile Grouts',
                    'Sonipat (Haryana) & Behror (Rajasthan) Manufacturing Plants',
                    'Zero Hollow Sound • Thin-Bed Notched Trowel Application'
                  ].map((item) => (
                    <button
                      key={`${dup}-${item}`}
                      type="button"
                      onClick={() => scrollTo('products', 'products')}
                      className="inline-flex items-center gap-2.5 hover:text-[#ffcb0f] whitespace-nowrap transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ffcb0f]" />
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* ====================================================================
              5. ANSWER-FIRST AEO QUICK ANSWER & WELCOME TO FASTEN CHEMICALS
             ==================================================================== */}
          <section className="relative overflow-hidden py-16 lg:py-20 bg-[#f5f5f7]">
            <AnimatedTileBackdrop variant="light" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              {/* Answer-First AEO Bento Card */}
              <ScrollReveal>
                <div className="apple-bento rounded-[32px] p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-9 space-y-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ffcb0f]/25 text-[#1d1d1f] text-[11px] font-semibold uppercase tracking-wider">
                      <BadgeCheck className="w-3.5 h-3.5 text-[#8a6500]" />
                      About Fasten Chemicals • At a Glance
                    </span>
                    <p className="text-sm sm:text-base text-[#1d1d1f] leading-relaxed">
                      {t.quickAnswer}
                    </p>
                  </div>
                  <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => openProductsListing('All')}
                      className="btn-shimmer w-full min-h-[44px] py-3 px-5 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-xs font-bold inline-flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span>Explore our range</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollTo('dealers', 'dealers')}
                      className="w-full min-h-[44px] py-3 px-5 rounded-full bg-[#f5f5f7] hover:bg-[#1d1d1f] text-[#1d1d1f] hover:text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#8a6500]" />
                      <span>Find a Dealer</span>
                    </button>
                  </div>
                </div>
              </ScrollReveal>

              {/* Welcome to Fasten Chemicals */}
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                <ScrollReveal direction="left" className="lg:col-span-6 space-y-5">
                  <SectionHeader
                    badge={t.welcomeBadge}
                    title={t.welcomeHeading}
                    centered={false}
                  />
                  <p className="text-xs sm:text-sm text-[#424245] leading-relaxed">
                    Good tiling starts with the right bond. Fasten makes easy-to-use adhesives
                    that hold ceramic, vitrified, porcelain and natural stone tiles firmly,
                    indoors and outdoors. Whether you are tiling a small bathroom, a large
                    kitchen or a commercial floor, there is a Fasten product built for the job.
                  </p>
                  <p className="text-xs sm:text-sm text-[#424245] leading-relaxed">
                    Our team of technical experts helps you choose the right product, the
                    right method and the right quantity, so the work is done once and done
                    well.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openProductsListing('All')}
                      className="btn-shimmer min-h-[44px] px-6 py-3 rounded-full bg-[#1d1d1f] hover:bg-[#ffcb0f] text-white hover:text-[#1d1d1f] text-xs font-bold inline-flex items-center gap-2 transition-colors"
                    >
                      <span>Explore our range</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href={`tel:${HELPLINE_TEL}`}
                      className="min-h-[44px] px-6 py-3 rounded-full bg-white border border-black/[0.08] text-[#1d1d1f] text-xs font-semibold inline-flex items-center gap-2 shadow-sm"
                    >
                      <Phone className="w-4 h-4 text-[#8a6500]" />
                      <span>{HELPLINE_DISPLAY}</span>
                    </a>
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="right" className="lg:col-span-6">
                  <div className="relative rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-black/[0.06] group">
                    <SafeImage
                      src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1000&q=85"
                      alt="Notched trowel tile adhesive application"
                      className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 text-white">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#ffcb0f]">
                          Two Manufacturing Units
                        </div>
                        <div className="text-sm font-semibold">
                          Sonipat (Haryana) & Behror (Rajasthan)
                        </div>
                      </div>
                      <span className="px-4 py-1.5 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-xs font-bold">
                        14 Specialized Products
                      </span>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* ====================================================================
              5B. SIGNATURE YELLOW SECTION (#FFCB0F) — APPLE BENTO CONCIERGE & WHY FASTEN
             ==================================================================== */}
          <section
            id="fasten-yellow-concierge"
            className="relative overflow-hidden py-20 lg:py-24 bg-[#ffcb0f] text-[#1d1d1f] scroll-mt-20"
          >
            {/* Subtle geometric tile highlight pattern on the yellow canvas */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(29,29,31,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(29,29,31,0.12) 1px, transparent 1px)',
                backgroundSize: '56px 56px'
              }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1d1d1f] text-[#ffcb0f] text-[11px] font-semibold uppercase tracking-[0.14em]">
                    <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                    Fasten Yellow Concierge • Built For Your Site
                  </span>
                  <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-[-0.015em] leading-[1.2] text-[#1d1d1f]">
                    Pick Your Fixing Task in One Tap — We Match the Exact Grade
                  </h2>
                </div>

                <a
                  href={`tel:${HELPLINE_TEL}`}
                  className="self-start lg:self-auto min-h-[48px] px-6 py-3 rounded-full bg-[#1d1d1f] hover:bg-white text-white hover:text-[#1d1d1f] text-xs font-bold inline-flex items-center gap-2.5 shadow-lg transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#ffcb0f]" />
                  <span>Direct Technical Desk: {HELPLINE_DISPLAY}</span>
                </a>
              </div>

              {/* Interactive Apple Bento Split inside the Yellow Section */}
              {(() => {
                const quickJobs = [
                  {
                    label: 'Ceramic & Wall Tiles',
                    badge: 'Interior Everyday',
                    productId: '1x-power-tile-adhesive',
                    tip: 'Thin-bed cementitious adhesive for standard ceramic, terracotta & quarry tiles with zero soaking needed.'
                  },
                  {
                    label: 'Vitrified Floor & Stone',
                    badge: 'Most Popular',
                    productId: '2x-power-vitrified-tile-adhesive',
                    tip: 'Polymer-modified grey adhesive engineered for dense vitrified tiles and natural stone floors.'
                  },
                  {
                    label: 'Outdoor & Heavy Granite',
                    badge: 'High Vibration S2',
                    productId: '6x-power-natural-stone-and-granite-adhesive',
                    tip: 'Maximum shear strength and flexibility for exterior walls, heavy granite & high-vibration areas.'
                  },
                  {
                    label: 'AAC Blocks & Bricks',
                    badge: 'Self-Curing Mortar',
                    productId: '5x-power-block-fix-adhesive',
                    tip: 'Thin-joint self-curing mortar for AAC blocks and bricks—no separate water curing required.'
                  },
                  {
                    label: 'Stain-Free Epoxy Joints',
                    badge: 'Bathrooms & Kitchens',
                    productId: '2-component-epoxy-tile-grout',
                    tip: 'Water- and stain-resistant 2-component epoxy grout that keeps wet-area joints spotless.'
                  }
                ];
                const chosen = quickJobs[yellowJobIdx] || quickJobs[1];
                const matchedProd =
                  PRODUCTS.find((p) => p.id === chosen.productId) || PRODUCTS[1];

                return (
                  <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left Bento Card: Tactile 1-Tap Task Pills + Live Bag Match */}
                    <div className="lg:col-span-7 rounded-[32px] bg-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-black/[0.06] flex flex-col justify-between space-y-6">
                      <div className="space-y-3">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
                          Step 1 — Tap what you are installing today:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {quickJobs.map((job, idx) => {
                            const isSelected = yellowJobIdx === idx;
                            return (
                              <button
                                key={job.label}
                                type="button"
                                onClick={() => setYellowJobIdx(idx)}
                                className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                                  isSelected
                                    ? 'bg-[#1d1d1f] text-[#ffcb0f] shadow-md scale-[1.02]'
                                    : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#ffcb0f]/35'
                                }`}
                              >
                                {job.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="rounded-[24px] bg-[#f5f5f7] p-5 sm:p-6 grid sm:grid-cols-12 gap-5 items-center">
                        <div className="sm:col-span-4 flex justify-center">
                          <FastenBagVisual product={matchedProd} className="w-28 h-40" />
                        </div>
                        <div className="sm:col-span-8 space-y-2.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-3 py-1 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-[10px] font-bold uppercase">
                              {chosen.badge}
                            </span>
                            <span className="text-xs font-semibold text-[#6e6e73]">
                              Pack: {matchedProd.packSize}
                            </span>
                          </div>
                          <h3 className="text-lg sm:text-xl font-bold text-[#1d1d1f]">
                            {matchedProd.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#424245] leading-relaxed">
                            {chosen.tip}
                          </p>
                          <div className="pt-2 flex flex-wrap gap-2.5">
                            <button
                              type="button"
                              onClick={() => openProductDetail(matchedProd.id)}
                              className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#1d1d1f] hover:bg-[#ffcb0f] text-white hover:text-[#1d1d1f] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                            >
                              <span>View Full Specs</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                            <a
                              href={getWhatsAppUrl(
                                `Hello Fasten Chemicals, I need ${matchedProd.name} for ${chosen.label}.`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[44px] px-4 py-2.5 rounded-full bg-white hover:bg-emerald-50 text-emerald-700 border border-black/[0.08] text-xs font-semibold inline-flex items-center gap-1.5"
                            >
                              <MessageCircle className="w-4 h-4" />
                              <span>Ask on WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Bento Stack: Why Choose Fasten 4 Pillars in Crisp Dark & White Bento Tiles */}
                    <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
                      {WHY_CHOOSE_FASTEN.map((pillar) => {
                        const IconComp = pillar.icon;
                        return (
                          <div
                            key={pillar.title}
                            className="rounded-[24px] bg-[#1d1d1f] text-white p-5 shadow-lg flex items-start gap-4 border border-white/10"
                          >
                            <div className="w-11 h-11 rounded-2xl bg-[#ffcb0f] text-[#1d1d1f] flex items-center justify-center shrink-0">
                              <IconComp className="w-5 h-5" />
                            </div>
                            <div className="space-y-1">
                              <h3 className="text-sm sm:text-base font-semibold text-white">
                                {pillar.title}
                              </h3>
                              <p className="text-xs text-[#d2d2d7] leading-relaxed">
                                {pillar.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
            </div>
          </section>

          {/* ====================================================================
              6. SHOP BY CATEGORY (5 ACTIVE CATEGORIES — APPLE BENTO TILES)
             ==================================================================== */}
          <section className="relative overflow-hidden py-20 bg-white">
            <AnimatedTileBackdrop variant="white" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <SectionHeader badge={t.categoriesBadge} title={t.categoriesHeading} />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                {CATEGORIES.map((cat, idx) => {
                  const IconComp = cat.icon;
                  return (
                    <ScrollReveal key={cat.id} delay={idx * 70}>
                      <TiltCard className="h-full rounded-[28px]">
                        <button
                          type="button"
                          onClick={() => openProductsListing(cat.filter)}
                          className="group relative h-80 w-full rounded-[28px] overflow-hidden text-left shadow-[0_8px_28px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_44px_rgba(0,0,0,0.14)] border border-black/[0.06] flex flex-col justify-between p-5"
                        >
                          <SafeImage
                            src={cat.image}
                            alt={cat.title}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/95 via-[#1c1c1c]/55 to-[#1c1c1c]/20" />

                          <div className="relative z-10 flex items-center justify-between">
                            <span className="w-10 h-10 rounded-2xl bg-[#ffcb0f] text-[#1c1c1c] flex items-center justify-center shadow-md group-hover:rotate-6 transition-transform">
                              <IconComp className="w-5 h-5" />
                            </span>
                            <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-[10px] font-semibold">
                              {cat.count}
                            </span>
                          </div>

                          <div className="relative z-10 space-y-1.5 text-white">
                            <h3 className="text-base font-semibold leading-snug group-hover:text-[#ffcb0f] transition-colors">
                              {cat.title}
                            </h3>
                            <p className="text-xs text-slate-200/90 leading-relaxed line-clamp-3">
                              {cat.desc}
                            </p>
                            <div className="pt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#ffcb0f]">
                              <span>Browse Category</span>
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </button>
                      </TiltCard>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ====================================================================
              7. FASTEN POWER SERIES CAROUSEL / GRID + SIDE-BY-SIDE COMPARE
             ==================================================================== */}
          <section id="products" className="relative overflow-hidden py-20 bg-[#f5f5f7] scroll-mt-20">
            <AnimatedTileBackdrop variant="light" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <SectionHeader
                  badge={t.productsBadge}
                  title={t.productsHeading}
                  centered={false}
                />

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex bg-white p-1 rounded-full border border-black/[0.06] shadow-sm">
                    <button
                      type="button"
                      onClick={() => setViewMode('carousel')}
                      className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        viewMode === 'carousel'
                          ? 'bg-[#1d1d1f] text-[#ffcb0f]'
                          : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                      }`}
                    >
                      Carousel
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        viewMode === 'grid'
                          ? 'bg-[#1d1d1f] text-[#ffcb0f]'
                          : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                      }`}
                    >
                      All ({filteredProducts.length})
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => openProductsListing('All')}
                    className="btn-shimmer min-h-[44px] px-5 py-2.5 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
                  >
                    <span>Full Catalog (/products/)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    'All',
                    'Tile & Stone Adhesives',
                    'Epoxy & Grouts',
                    'Admixtures',
                    'Cleaners & Care'
                  ].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setProductCat(cat);
                        setCarouselIdx(0);
                      }}
                      className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                        productCat === cat
                          ? 'bg-[#1d1d1f] text-[#ffcb0f] shadow-sm'
                          : 'bg-white text-[#424245] border border-black/[0.06] hover:border-[#ffcb0f]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {viewMode === 'carousel' && filteredProducts.length > 3 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setCarouselIdx(
                          (prev) => (prev - 1 + filteredProducts.length) % filteredProducts.length
                        )
                      }
                      aria-label="Previous products"
                      className="w-11 h-11 rounded-full bg-white border border-black/[0.08] hover:bg-[#ffcb0f] text-[#1d1d1f] flex items-center justify-center shadow-sm transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCarouselIdx((prev) => (prev + 1) % filteredProducts.length)
                      }
                      aria-label="Next products"
                      className="w-11 h-11 rounded-full bg-white border border-black/[0.08] hover:bg-[#ffcb0f] text-[#1d1d1f] flex items-center justify-center shadow-sm transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Product Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleProducts.map((product) => {
                  const isCompared = compareIds.includes(product.id);
                  return (
                    <TiltCard key={product.id} className="h-full rounded-[28px]">
                      <div className="group h-full apple-bento rounded-[28px] overflow-hidden flex flex-col">
                        <button
                          type="button"
                          onClick={() => openProductDetail(product.id)}
                          className="relative h-64 w-full tile-studio-bg flex items-center justify-center pt-14 pb-5 px-5 overflow-hidden border-b border-black/[0.05]"
                        >
                          <span
                            className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider text-white shadow z-10"
                            style={{ backgroundColor: product.color }}
                          >
                            {product.grade}
                          </span>
                          <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#1d1d1f] text-[#ffcb0f] text-[10px] font-semibold uppercase shadow z-10">
                            {product.packSize}
                          </span>
                          <div className="group-hover:scale-105 transition-transform duration-300">
                            <FastenBagVisual product={product} className="w-32 h-44" />
                          </div>
                        </button>

                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-semibold text-[#8a6500] uppercase tracking-wider">
                                {product.suitabilityTag}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleCompare(product.id)}
                                className={`px-3 py-1 rounded-full text-[10px] font-semibold inline-flex items-center gap-1 transition-colors ${
                                  isCompared
                                    ? 'bg-[#ffcb0f] text-[#1d1d1f]'
                                    : 'bg-[#f5f5f7] text-[#424245] hover:bg-[#ffcb0f]/30'
                                }`}
                              >
                                <Scale className="w-3 h-3" />
                                {isCompared ? 'Compared' : '+ Compare'}
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => openProductDetail(product.id)}
                              className="text-left block"
                            >
                              <h3 className="typo-underline-draw text-base sm:text-lg font-semibold text-[#1d1d1f] group-hover:text-[#c99200] transition-colors">
                                {product.name}
                              </h3>
                            </button>

                            <p className="text-xs sm:text-sm text-[#424245] leading-relaxed line-clamp-2">
                              {product.quickAnswer}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-black/[0.05] flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openProductDetail(product.id)}
                              className="btn-shimmer flex-1 min-h-[44px] py-2.5 px-4 rounded-full bg-[#1d1d1f] hover:bg-[#ffcb0f] text-white hover:text-[#1d1d1f] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <span>Product Details</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setSpecModal(product)}
                              aria-label={`Quick specs for ${product.name}`}
                              className="w-11 h-11 rounded-full bg-[#f5f5f7] hover:bg-[#ffcb0f]/30 text-[#1d1d1f] flex items-center justify-center shrink-0"
                            >
                              <ZoomIn className="w-4 h-4" />
                            </button>
                            <a
                              href={getWhatsAppUrl(
                                `Hello Fasten Chemicals, please share TDS & dealer price for ${product.name}.`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`WhatsApp enquiry for ${product.name}`}
                              className="w-11 h-11 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0"
                            >
                              <MessageCircle className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  );
                })}
              </div>

              {compareIds.length > 0 && (
                <div className="bg-[#1d1d1f] text-white rounded-[28px] px-5 py-4 flex flex-wrap items-center justify-between gap-4 shadow-xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-[#ffcb0f] uppercase">
                      Compare ({compareIds.length}/3):
                    </span>
                    {comparedProducts.map((p) => (
                      <span
                        key={p.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold"
                      >
                        {p.name}
                        <button
                          type="button"
                          onClick={() => toggleCompare(p.id)}
                          className="hover:text-[#ffcb0f]"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCompareIds([])}
                      className="min-h-[40px] px-4 py-2 rounded-full bg-white/10 text-xs font-semibold"
                    >
                      Clear
                    </button>
                    <button
                      type="button"
                      disabled={compareIds.length < 2}
                      onClick={() => setCompareModalOpen(true)}
                      className="min-h-[40px] px-5 py-2 rounded-full bg-[#ffcb0f] disabled:opacity-40 text-[#1d1d1f] text-xs font-bold"
                    >
                      Compare Side-by-Side
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* ====================================================================
              8. QUICK SELECTION GUIDE & TILE ADHESIVE VS CEMENT COMPARISON
             ==================================================================== */}
          <section className="relative overflow-hidden py-20 bg-white">
            <AnimatedTileBackdrop variant="white" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              {/* Interactive Quick Selection Guide */}
              <div className="space-y-10">
                <SectionHeader badge={t.guideBadge} title={t.guideHeading} />

                <div className="grid lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8 rounded-[32px] bg-white border border-black/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.04)] overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#1d1d1f] text-white">
                          <tr>
                            <th className="py-4 px-5 font-semibold">If you are fixing...</th>
                            <th className="py-4 px-5 font-semibold">Use</th>
                            <th className="py-4 px-5 font-semibold">Pack</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/[0.06]">
                          {ADHESIVE_GUIDE_ROWS.map((row, idx) => {
                            const active = selectedGuideIdx === idx;
                            return (
                              <tr
                                key={row.job}
                                onMouseEnter={() => setSelectedGuideIdx(idx)}
                                onClick={() => setSelectedGuideIdx(idx)}
                                className={`cursor-pointer transition-colors ${
                                  active ? 'bg-[#ffcb0f]/20' : 'hover:bg-[#f5f5f7]'
                                }`}
                              >
                                <td className="py-3.5 px-5 font-medium text-[#1d1d1f]">
                                  {row.job}
                                </td>
                                <td className="py-3.5 px-5 font-semibold text-[#1d1d1f]">
                                  {row.product}
                                </td>
                                <td className="py-3.5 px-5">
                                  <span className="px-3 py-1 rounded-full bg-[#1d1d1f] text-[#ffcb0f] text-[11px] font-bold whitespace-nowrap">
                                    {row.pack}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Live Bag Preview Card */}
                  {(() => {
                    const activeRow =
                      ADHESIVE_GUIDE_ROWS[selectedGuideIdx] || ADHESIVE_GUIDE_ROWS[1];
                    const spotlightProd =
                      PRODUCTS.find((p) => p.id === activeRow.productId) || PRODUCTS[1];
                    return (
                      <div className="lg:col-span-4 rounded-[32px] bg-[#1d1d1f] text-white p-6 sm:p-7 shadow-xl space-y-5 border border-white/10">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 rounded-full bg-[#ffcb0f]/15 text-[#ffcb0f] text-[10px] font-bold uppercase tracking-wider">
                            Recommended Match
                          </span>
                          <span className="text-xs font-semibold text-[#a1a1a6]">
                            {activeRow.pack}
                          </span>
                        </div>
                        <div className="rounded-[24px] tile-studio-bg p-5 flex items-center justify-center">
                          <FastenBagVisual product={spotlightProd} className="w-32 h-44" />
                        </div>
                        <div className="space-y-1.5">
                          <h3 className="text-lg font-semibold text-white">
                            {spotlightProd.name}
                          </h3>
                          <p className="text-xs text-[#d2d2d7] leading-relaxed">
                            {spotlightProd.quickAnswer}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => openProductDetail(spotlightProd.id)}
                          className="btn-shimmer w-full min-h-[44px] py-3 px-5 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-xs font-bold inline-flex items-center justify-center gap-2"
                        >
                          <span>View Product Page</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Tile Adhesive vs Cement Comparison Table & Interactive Simulator */}
              <div className="space-y-10 pt-4">
                <SectionHeader badge={t.vsBadge} title={t.vsHeading} />

                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 rounded-[32px] bg-white border border-black/[0.08] shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#f5f5f7] border-b border-black/[0.08]">
                          <tr>
                            <th className="py-4 px-5 font-semibold text-[#1d1d1f]">Point</th>
                            <th className="py-4 px-5 font-semibold text-[#1d1d1f] bg-[#ffcb0f]/25">
                              Fasten Tile Adhesive
                            </th>
                            <th className="py-4 px-5 font-semibold text-[#6e6e73]">
                              Cement Mortar
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/[0.06]">
                          {ADHESIVE_VS_CEMENT.map((item) => (
                            <tr key={item.point}>
                              <td className="py-3.5 px-5 font-semibold text-[#1d1d1f]">
                                {item.point}
                              </td>
                              <td className="py-3.5 px-5 font-medium text-[#1d1d1f] bg-[#ffcb0f]/[0.08]">
                                {item.adhesive}
                              </td>
                              <td className="py-3.5 px-5 text-[#6e6e73]">{item.cement}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Interactive Bond & Bed Simulator */}
                  <div className="lg:col-span-4 rounded-[32px] bg-[#f5f5f7] border border-black/[0.08] p-6 space-y-5">
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#8a6500]">
                        Interactive Bond Comparison
                      </span>
                      <h3 className="text-base font-semibold text-[#1d1d1f]">
                        How Tile Fixing Has Changed
                      </h3>
                    </div>
                    <p className="text-xs text-[#424245] leading-relaxed">
                      Vitrified tiles are dense and do not absorb water, so soaking does not
                      help. They need a polymer-modified adhesive applied in a uniform thin bed.
                    </p>
                    <div className="rounded-2xl bg-white p-4 border border-black/[0.06] space-y-3">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-[#8a6500]">
                          Polymer Thin-Bed ({bondSlider}% Contact)
                        </span>
                        <span className="text-[#6e6e73]">Cement Mortar</span>
                      </div>
                      <input
                        type="range"
                        min="35"
                        max="100"
                        value={bondSlider}
                        onChange={(e) => setBondSlider(Number(e.target.value))}
                        aria-label="Adhesive contact percentage"
                        className="w-full accent-[#ffcb0f] cursor-pointer"
                      />
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="rounded-xl bg-[#ffcb0f]/20 p-2.5">
                          <div className="font-bold text-[#1d1d1f]">3–4 mm Bed</div>
                          <div className="text-[#424245]">Zero hollow sound</div>
                        </div>
                        <div className="rounded-xl bg-[#f5f5f7] p-2.5">
                          <div className="font-bold text-[#6e6e73]">12–20 mm Bed</div>
                          <div className="text-[#6e6e73]">Risk of shrinkage</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ====================================================================
              9. SMART SITE TOOLS (CALCULATOR, PRODUCT SELECTOR, MIXING GUIDE)
             ==================================================================== */}
          <section id="tools" className="relative overflow-hidden py-20 bg-[#f5f5f7] scroll-mt-20">
            <AnimatedTileBackdrop variant="light" />
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <SectionHeader badge={t.toolsBadge} title={t.toolsHeading} />

              <div className="flex justify-center">
                <div className="inline-flex flex-wrap justify-center gap-1.5 bg-white p-1.5 rounded-full border border-black/[0.08] shadow-sm">
                  {[
                    ['calculator', 'Coverage Calculator', Calculator],
                    ['selector', 'Smart Product Selector', SlidersHorizontal],
                    ['mixing', 'Mixing & Trowel Guide', Wrench]
                  ].map(([key, label, IconComp]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setToolTab(key)}
                      className={`min-h-[44px] px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 transition-all ${
                        toolTab === key
                          ? 'bg-[#1d1d1f] text-[#ffcb0f] shadow'
                          : 'text-[#424245] hover:text-[#1d1d1f]'
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] bg-white border border-black/[0.08] shadow-xl p-6 sm:p-10">
                {toolTab === 'calculator' && (
                  <div className="grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block h-7 text-xs font-semibold text-[#424245]">
                          Tiling Area ({calcUnit === 'sqft' ? 'sq. ft' : 'sq. m'})
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="number"
                            min="1"
                            value={calcArea}
                            onChange={(e) => setCalcArea(e.target.value)}
                            className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-sm font-semibold"
                          />
                          <select
                            value={calcUnit}
                            onChange={(e) => setCalcUnit(e.target.value)}
                            className="h-11 px-3 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs font-bold"
                          >
                            <option value="sqft">sq.ft</option>
                            <option value="sqm">sq.m</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block h-7 text-xs font-semibold text-[#424245]">
                          Tile Size (mm)
                        </label>
                        <select
                          value={calcTileSize}
                          onChange={(e) => setCalcTileSize(e.target.value)}
                          className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs font-semibold"
                        >
                          <option value="300x300">300 × 300 mm (Ceramic)</option>
                          <option value="600x600">600 × 600 mm (Vitrified)</option>
                          <option value="600x1200">600 × 1200 mm (Large Format)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block h-7 text-xs font-semibold text-[#424245]">
                          Joint Width (mm)
                        </label>
                        <select
                          value={calcJoint}
                          onChange={(e) => setCalcJoint(e.target.value)}
                          className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs font-semibold"
                        >
                          <option value="2">2 mm</option>
                          <option value="3">3 mm (Standard)</option>
                          <option value="5">5 mm (Wide Joint)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block h-7 text-xs font-semibold text-[#424245]">
                          Adhesive Bed Thickness (mm)
                        </label>
                        <select
                          value={calcBed}
                          onChange={(e) => setCalcBed(e.target.value)}
                          className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs font-semibold"
                        >
                          <option value="3">3 mm (Wall / Small Tile)</option>
                          <option value="4">4 mm (Standard Floor)</option>
                          <option value="6">6 mm (Large Stone / Slab)</option>
                        </select>
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-[28px] bg-[#1d1d1f] text-white p-6 space-y-4">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#ffcb0f]">
                        Estimated Material Requirement
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-white/10 p-4">
                          <div className="text-2xl font-bold text-[#ffcb0f]">
                            {calcOutput.bags} Bags
                          </div>
                          <div className="text-[11px] text-[#d2d2d7]">
                            20 kg Adhesive (~{calcOutput.totalKg} kg)
                          </div>
                        </div>
                        <div className="rounded-2xl bg-white/10 p-4">
                          <div className="text-2xl font-bold text-white">
                            {calcOutput.groutKg} kg
                          </div>
                          <div className="text-[11px] text-[#d2d2d7]">
                            Tile / Epoxy Grout
                          </div>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#a1a1a6] leading-relaxed">
                        Note: Quantities are indicative estimates. Exact consumption depends on
                        substrate flatness, trowel notch size, and product TDS.
                      </p>
                      <a
                        href={getWhatsAppUrl(
                          `Hello Fasten Chemicals, my area is ${calcArea} ${calcUnit} and I need approx ${calcOutput.bags} bags of adhesive & ${calcOutput.groutKg} kg grout.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shimmer w-full min-h-[44px] py-3 px-5 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-xs font-bold inline-flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Estimate on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}

                {toolTab === 'selector' && (
                  <div className="grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#424245] mb-1.5">
                          1. What are you fixing?
                        </label>
                        <select
                          value={selTileType}
                          onChange={(e) => setSelTileType(e.target.value)}
                          className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs font-semibold"
                        >
                          <option value="ceramic">Ceramic / Terracotta / Quarry Tiles</option>
                          <option value="vitrified">Vitrified / Porcelain Tiles</option>
                          <option value="marble">Light Marble / Translucent Stone</option>
                          <option value="granite">Heavy Granite / Natural Stone</option>
                          <option value="mosaic">Glass Mosaics & Wall Tiles</option>
                          <option value="aac">AAC Blocks & Bricks</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#424245] mb-1.5">
                          2. Where is the installation?
                        </label>
                        <select
                          value={selLocation}
                          onChange={(e) => setSelLocation(e.target.value)}
                          className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs font-semibold"
                        >
                          <option value="floor">Interior Floor / Living Room / Kitchen</option>
                          <option value="bathroom">Bathroom / Wet Area</option>
                          <option value="facade">Outdoor Wall / Facade / Balcony</option>
                          <option value="pool">High-Vibration / Swimming Pool</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#424245] mb-1.5">
                          3. Substrate Type
                        </label>
                        <select
                          value={selSubstrate}
                          onChange={(e) => setSelSubstrate(e.target.value)}
                          className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs font-semibold"
                        >
                          <option value="concrete">Cement Screed / Concrete / Plaster</option>
                          <option value="tile-on-tile">Existing Tile / Dense Base</option>
                          <option value="wood-metal">Wood, Steel or Glass</option>
                        </select>
                      </div>
                    </div>

                    {selectorOutput.product && (
                      <div className="lg:col-span-5 rounded-[28px] bg-[#1d1d1f] text-white p-6 space-y-4">
                        <span className="px-3 py-1 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-[10px] font-bold uppercase">
                          Recommended Fasten Product
                        </span>
                        <div className="flex items-center gap-4">
                          <FastenBagVisual
                            product={selectorOutput.product}
                            className="w-24 h-36 shrink-0"
                          />
                          <div className="space-y-1.5">
                            <h3 className="text-base font-bold text-white">
                              {selectorOutput.product.name}
                            </h3>
                            <p className="text-xs text-[#d2d2d7] leading-relaxed">
                              {selectorOutput.reason}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => openProductDetail(selectorOutput.product.id)}
                          className="btn-shimmer w-full min-h-[44px] py-3 px-5 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-xs font-bold inline-flex items-center justify-center gap-2"
                        >
                          <span>Open Product Specifications</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {toolTab === 'mixing' && (
                  <div className="grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#424245] mb-1.5">
                          Select Fasten Product
                        </label>
                        <select
                          value={mixProductId}
                          onChange={(e) => setMixProductId(e.target.value)}
                          className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs font-semibold"
                        >
                          {PRODUCTS.slice(0, 8).map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name} ({p.packSize})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#424245] mb-1.5">
                          Number of 20 kg Bags: <strong>{mixBags} Bags</strong>
                        </label>
                        <input
                          type="range"
                          min="1"
                          max="50"
                          value={mixBags}
                          onChange={(e) => setMixBags(Number(e.target.value))}
                          className="w-full accent-[#ffcb0f]"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-[28px] bg-[#1d1d1f] text-white p-6 space-y-3">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#ffcb0f]">
                        Mixing & Application Checklist
                      </div>
                      <h3 className="text-base font-bold">{mixProduct.name}</h3>
                      <ul className="space-y-2 text-xs text-[#d2d2d7]">
                        <li>• Total Powder: {mixBags * 20} kg</li>
                        <li>• Gauging Water: Strictly follow ratio printed on bag / TDS</li>
                        <li>• Mixing: Stir with slow-speed paddle mixer to lump-free paste</li>
                        <li>• Application: Comb with notched trowel; verify open time in TDS</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* ====================================================================
              10. SOLUTIONS TO COMMON TILING PROBLEMS (6 SOLUTIONS — SEO CONTENT v1)
             ==================================================================== */}
          <section id="solutions" className="relative overflow-hidden py-20 bg-white scroll-mt-20">
            <AnimatedTileBackdrop variant="white" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <SectionHeader badge={t.solutionsBadge} title={t.solutionsHeading} />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SOLUTIONS.map((sol, idx) => {
                  const IconComp = sol.icon;
                  return (
                    <ScrollReveal key={sol.id} delay={idx * 70}>
                      <div className="group h-full apple-bento rounded-[28px] overflow-hidden flex flex-col">
                        <div className="relative h-48 overflow-hidden">
                          <SafeImage
                            src={sol.image}
                            alt={sol.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f]/80 via-transparent to-transparent" />
                          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-[10px] font-bold uppercase tracking-wider">
                            {sol.tag}
                          </span>
                          <span className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-xl bg-white/90 text-[#1d1d1f] flex items-center justify-center">
                            <IconComp className="w-4 h-4" />
                          </span>
                        </div>

                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <h3 className="text-base sm:text-lg font-semibold text-[#1d1d1f] group-hover:text-[#c99200] transition-colors">
                              {sol.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#424245] leading-relaxed">
                              {sol.excerpt}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => openProductDetail(sol.productId)}
                              className="text-xs font-bold text-[#8a6500] hover:text-[#1d1d1f] inline-flex items-center gap-1"
                            >
                              <span>Use {sol.recommended}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ====================================================================
              11. 4-STEP FIXING PROCESS & TECHNICAL DOCUMENTS LIBRARY
             ==================================================================== */}
          <section id="resources" className="relative overflow-hidden py-20 bg-[#f5f5f7] scroll-mt-20">
            <AnimatedTileBackdrop variant="light" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              {/* 4-Step Application Process */}
              <div className="space-y-10">
                <SectionHeader badge={t.processBadge} title={t.processHeading} />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {PROCESS_STEPS.map((step, idx) => {
                    const IconComp = step.icon;
                    const isCurrent = activeStep === idx;
                    return (
                      <button
                        key={step.num}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        className={`text-left rounded-[28px] p-6 transition-all border ${
                          isCurrent
                            ? 'bg-[#1d1d1f] text-white border-[#ffcb0f] shadow-xl -translate-y-1'
                            : 'bg-white text-[#1d1d1f] border-black/[0.06] hover:border-[#ffcb0f]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="w-11 h-11 rounded-2xl bg-[#ffcb0f] text-[#1d1d1f] flex items-center justify-center">
                            <IconComp className="w-5 h-5" />
                          </span>
                          <span
                            className={`text-xs font-bold ${
                              isCurrent ? 'text-[#ffcb0f]' : 'text-[#6e6e73]'
                            }`}
                          >
                            STEP {step.num}
                          </span>
                        </div>
                        <h3 className="text-base font-semibold mb-1.5">{step.title}</h3>
                        <p
                          className={`text-xs leading-relaxed ${
                            isCurrent ? 'text-[#d2d2d7]' : 'text-[#424245]'
                          }`}
                        >
                          {step.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* TDS & SDS Documents Library */}
              <div className="rounded-[32px] bg-white border border-black/[0.08] p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8a6500]">
                      Technical Resources (TR-01)
                    </span>
                    <h3 className="text-xl font-semibold text-[#1d1d1f]">
                      TDS, SDS & Product Catalogue Library
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['All', 'TDS', 'SDS', 'Catalogue'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setDocFilter(type)}
                        className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold ${
                          docFilter === type
                            ? 'bg-[#1d1d1f] text-[#ffcb0f]'
                            : 'bg-[#f5f5f7] text-[#424245]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {filteredDocs.map((doc) => (
                    <div
                      key={doc.id}
                      className="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-4 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-[10px] font-bold">
                            {doc.type}
                          </span>
                          <span className="text-[11px] text-[#6e6e73]">{doc.size}</span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-semibold text-[#1d1d1f]">
                          {doc.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDocs((prev) =>
                            prev.map((d) =>
                              d.id === doc.id ? { ...d, downloads: d.downloads + 1 } : d
                            )
                          )
                        }
                        className="min-h-[40px] w-full py-2 px-3 rounded-full bg-white hover:bg-[#1d1d1f] text-[#1d1d1f] hover:text-[#ffcb0f] border border-black/[0.08] text-xs font-semibold inline-flex items-center justify-between transition-colors"
                      >
                        <span>Download ({doc.downloads})</span>
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ====================================================================
              12. PROJECTS WE HAVE SUPPLIED (14 REAL PROJECTS) & DEALER LOCATOR
             ==================================================================== */}
          <section id="about" className="relative overflow-hidden py-20 bg-white scroll-mt-20">
            <AnimatedTileBackdrop variant="white" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              {/* Projects We Have Supplied */}
              <div className="space-y-8">
                <SectionHeader badge={t.projectsBadge} title={t.projectsHeading} />

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {['All', 'Karnal', 'Panipat', 'Samalkha', 'Pune', 'Hyderabad'].map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setProjectCity(city)}
                      className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        projectCity === city
                          ? 'bg-[#1d1d1f] text-[#ffcb0f]'
                          : 'bg-[#f5f5f7] text-[#424245] hover:bg-[#ffcb0f]/25'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                  {['All', 'Residential', 'Hospitality', 'Institutional', 'Commercial'].map(
                    (type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectCat(type)}
                        className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          projectCat === type
                            ? 'bg-[#ffcb0f] text-[#1d1d1f]'
                            : 'bg-white border border-black/[0.08] text-[#6e6e73]'
                        }`}
                      >
                        {type === 'All' ? 'All Sectors' : type}
                      </button>
                    )
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {filteredProjects.map((proj) => (
                    <div
                      key={`${proj.name}-${proj.city}`}
                      className="apple-bento rounded-2xl p-5 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#ffcb0f]/25 text-[#8a6500] text-[10px] font-bold">
                          {proj.type}
                        </span>
                        <h3 className="text-sm font-semibold text-[#1d1d1f]">{proj.name}</h3>
                        <div className="text-xs text-[#6e6e73] flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#8a6500]" />
                          <span>{proj.city}</span>
                        </div>
                      </div>
                      <Building2 className="w-5 h-5 text-[#1d1d1f]/40 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Dealer Locator & Territory Availability Checker (#dealers) */}
              <div
                id="dealers"
                className="rounded-[32px] bg-[#1d1d1f] text-white p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center scroll-mt-24"
              >
                <div className="lg:col-span-6 space-y-4">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffcb0f]/15 text-[#ffcb0f] text-[11px] font-bold uppercase tracking-wider">
                    <Navigation className="w-3.5 h-3.5" />
                    Authorized Distribution Network (DL-01 / DL-03)
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-semibold">
                    Find a Fasten Dealer or Check Territory Availability
                  </h3>
                  <p className="text-xs sm:text-sm text-[#d2d2d7] leading-relaxed">
                    Fasten products are supplied through authorized distributors across Haryana,
                    Delhi, Punjab and Uttar Pradesh. Enter your 6-digit pincode to locate
                    supply or apply for dealership.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {['Haryana', 'Delhi NCR', 'Punjab', 'Uttar Pradesh', 'Rajasthan'].map(
                      (st) => (
                        <span
                          key={st}
                          className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-[#ffcb0f]"
                        >
                          {st}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6 rounded-[24px] bg-white/5 border border-white/10 p-6 space-y-4">
                  <form onSubmit={handleTerritoryCheck} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      maxLength={6}
                      value={territoryPin}
                      onChange={(e) => setTerritoryPin(e.target.value.replace(/\D/g, ''))}
                      placeholder="Enter 6-digit Pincode (e.g. 131101 or 301701)"
                      className="flex-1 h-12 px-4 rounded-full bg-white text-[#1d1d1f] text-xs sm:text-sm font-semibold focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="btn-shimmer min-h-[48px] px-6 py-3 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-xs font-bold shrink-0"
                    >
                      Check Pincode
                    </button>
                  </form>
                  {territoryStatus && (
                    <div
                      className={`rounded-2xl p-4 text-xs leading-relaxed ${
                        territoryStatus.type === 'error'
                          ? 'bg-red-500/20 text-red-200 border border-red-400/30'
                          : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                      }`}
                    >
                      {territoryStatus.msg}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* ====================================================================
              13. LATEST FROM THE BLOG & 8 HOMEPAGE FAQS (FAQPage SCHEMA)
             ==================================================================== */}
          <section id="faqs" className="relative overflow-hidden py-20 bg-[#f5f5f7] scroll-mt-20">
            <AnimatedTileBackdrop variant="light" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              {/* Blog Posts */}
              <div className="space-y-10">
                <SectionHeader badge={t.blogBadge} title={t.blogHeading} />

                <div className="grid md:grid-cols-3 gap-6">
                  {BLOG_POSTS.map((post) => (
                    <article
                      key={post.id}
                      className="group apple-bento rounded-[28px] overflow-hidden flex flex-col"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <SafeImage
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1d1d1f] text-[#ffcb0f] text-[10px] font-bold">
                          {post.date}
                        </span>
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8a6500]">
                            {post.tag}
                          </span>
                          <h3 className="text-base font-semibold text-[#1d1d1f] group-hover:text-[#c99200] transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-xs text-[#424245] leading-relaxed">{post.excerpt}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => scrollTo('enquiry', 'contact')}
                          className="pt-2 text-xs font-bold text-[#1d1d1f] hover:text-[#8a6500] inline-flex items-center gap-1"
                        >
                          <span>Ask Technical Team</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* 8 Homepage FAQs */}
              <div className="max-w-4xl mx-auto space-y-8">
                <SectionHeader badge={t.faqBadge} title={t.faqHeading} />

                <div className="space-y-3">
                  {HOMEPAGE_FAQS.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={faq.q}
                        className={`rounded-2xl border transition-all ${
                          isOpen
                            ? 'bg-white border-[#ffcb0f] shadow-md'
                            : 'bg-white/80 border-black/[0.06]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                          className="w-full min-h-[52px] px-5 py-4 text-left flex items-center justify-between gap-4"
                        >
                          <span className="text-xs sm:text-sm font-semibold text-[#1d1d1f]">
                            {faq.q}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#6e6e73] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs sm:text-sm text-[#424245] leading-relaxed">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* ====================================================================
              14. TALK TO A FASTEN EXPERT & DISTRIBUTOR APPLICATION FORM (#enquiry)
             ==================================================================== */}
          <section id="enquiry" className="relative overflow-hidden py-20 bg-white scroll-mt-20">
            <AnimatedTileBackdrop variant="white" />
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <SectionHeader badge={t.enquiryBadge} title={t.enquiryHeading} />

              <div className="rounded-[32px] bg-[#f5f5f7] border border-black/[0.08] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div className="inline-flex bg-white p-1 rounded-full border border-black/[0.08]">
                    <button
                      type="button"
                      onClick={() => {
                        setEstTab('quote');
                        setFormStep(1);
                        setFormToast(null);
                      }}
                      className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold ${
                        estTab === 'quote'
                          ? 'bg-[#1d1d1f] text-[#ffcb0f]'
                          : 'text-[#424245]'
                      }`}
                    >
                      Ask an Expert / Quote
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEstTab('dealer');
                        setFormStep(1);
                        setFormToast(null);
                      }}
                      className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold ${
                        estTab === 'dealer'
                          ? 'bg-[#1d1d1f] text-[#ffcb0f]'
                          : 'text-[#424245]'
                      }`}
                    >
                      Become a Dealer
                    </button>
                  </div>

                  <h3 className="text-xl font-semibold text-[#1d1d1f]">
                    {estTab === 'quote'
                      ? 'Tell Us What You Are Fixing'
                      : 'Apply to Become an Authorized Fasten Distributor'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#424245] leading-relaxed">
                    {estTab === 'quote'
                      ? 'Share your tile or stone type, project size and location. Our technical desk responds promptly with product & quantity guidance.'
                      : 'Partner with Fasten Chemicals across Haryana, Delhi NCR, Punjab, Uttar Pradesh & Rajasthan with factory-direct dispatch.'}
                  </p>

                  <div className="rounded-2xl bg-white p-4 border border-black/[0.06] space-y-2 text-xs">
                    <div className="font-bold text-[#1d1d1f]">Direct Helpline & WhatsApp</div>
                    <a
                      href={`tel:${HELPLINE_TEL}`}
                      className="text-[#8a6500] font-bold flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      {HELPLINE_DISPLAY}
                    </a>
                    <div className="text-[#6e6e73] flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {COMPANY_EMAIL}
                    </div>
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!consentChecked) return;
                    if (formStep === 1) {
                      setFormStep(2);
                      return;
                    }
                    setFormToast(
                      `Thank you, ${formState.name || 'Partner'}! Your ${
                        estTab === 'quote' ? 'product enquiry' : 'distributor application'
                      } has been logged and routed to our team.`
                    );
                    setFormStep(1);
                    setOtpInput('');
                  }}
                  className="lg:col-span-7 rounded-[28px] bg-white border border-black/[0.08] p-6 sm:p-8 shadow-sm space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#424245] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="Your name"
                        className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#424245] mb-1">
                        Mobile Number (OTP) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, phone: e.target.value }))
                        }
                        placeholder="+91 98XXX XXXXX"
                        className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#424245] mb-1">
                        City / Pincode *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.city}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, city: e.target.value }))
                        }
                        placeholder="e.g. Sonipat / 131101"
                        className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#424245] mb-1">
                        {estTab === 'quote' ? 'Product or Project' : 'Business / GST Number'}
                      </label>
                      {estTab === 'quote' ? (
                        <select
                          value={formState.product}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, product: e.target.value }))
                          }
                          className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs font-semibold"
                        >
                          {PRODUCTS.map((p) => (
                            <option key={p.id} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          value={formState.gst}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, gst: e.target.value }))
                          }
                          placeholder="GSTIN (Optional)"
                          className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs sm:text-sm"
                        />
                      )}
                    </div>
                  </div>

                  {estTab === 'quote' && (
                    <div>
                      <label className="block text-xs font-semibold text-[#424245] mb-1">
                        Project Size (sq. ft or bags)
                      </label>
                      <input
                        type="text"
                        value={formState.projectSize}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, projectSize: e.target.value }))
                        }
                        placeholder="e.g. 1,500 sq. ft or 25 bags"
                        className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs sm:text-sm"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-[#424245] mb-1">
                      Message / Site Requirement
                    </label>
                    <textarea
                      rows={3}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      placeholder="Tell us what tile/stone you are fixing, substrate and indoor/outdoor location..."
                      className="w-full p-3.5 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs sm:text-sm"
                    />
                  </div>

                  {formStep === 2 && (
                    <div className="rounded-2xl bg-[#ffcb0f]/20 border border-[#ffcb0f] p-4 space-y-2">
                      <div className="text-xs font-bold text-[#1d1d1f]">
                        Enter 4-Digit Mobile OTP sent to {formState.phone}
                      </div>
                      <input
                        type="text"
                        maxLength={4}
                        required
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                        placeholder="Enter 4-digit OTP (e.g. 1234)"
                        className="w-44 h-11 px-4 rounded-xl bg-white border border-black/15 text-sm font-bold tracking-widest"
                      />
                    </div>
                  )}

                  <label className="flex items-start gap-2.5 text-[11px] text-[#6e6e73] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-0.5 accent-[#1d1d1f]"
                    />
                    <span>
                      I consent to Fasten Chemicals contacting me regarding this enquiry in
                      accordance with India&apos;s DPDP Act 2023.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="btn-shimmer w-full min-h-[48px] py-3.5 px-6 rounded-full bg-[#1d1d1f] hover:bg-[#ffcb0f] text-white hover:text-[#1d1d1f] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {formStep === 1 ? 'Verify Mobile & Continue' : 'Submit Enquiry'}
                    </span>
                  </button>

                  {formToast && (
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-medium text-emerald-800">
                      {formToast}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ====================================================================
          CORPORATE FOOTER (SEO & AEO CONTENT v1 — EXACT FACTORY ADDRESSES)
         ==================================================================== */}
      <footer className="bg-[#1d1d1f] text-[#d2d2d7] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <FastenLogo light />
            <p className="text-xs text-[#a1a1a6] leading-relaxed">
              Fasten Chemicals manufactures tile and stone adhesives, tile grouts, epoxy
              grouts, waterproofing admixture and tile cleaners at two factories in Sonipat
              (Haryana) and Behror (Rajasthan).
            </p>
            <div className="space-y-1.5 text-xs">
              <a
                href={`tel:${HELPLINE_TEL}`}
                className="flex items-center gap-2 text-[#ffcb0f] font-semibold"
              >
                <Phone className="w-3.5 h-3.5" />
                {HELPLINE_DISPLAY}
              </a>
              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className="flex items-center gap-2 text-[#d2d2d7] hover:text-white"
              >
                <Mail className="w-3.5 h-3.5 text-[#ffcb0f]" />
                {COMPANY_EMAIL}
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => openProductsListing('All')}
                  className="hover:text-[#ffcb0f]"
                >
                  All Products (14)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('solutions', 'solutions')}
                  className="hover:text-[#ffcb0f]"
                >
                  Solutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('dealers', 'dealers')}
                  className="hover:text-[#ffcb0f]"
                >
                  Find a Dealer
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('resources', 'resources')}
                  className="hover:text-[#ffcb0f]"
                >
                  TDS & SDS Resources
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('enquiry', 'contact')}
                  className="hover:text-[#ffcb0f]"
                >
                  Ask an Expert
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Manufacturing Units
            </h4>
            <div className="rounded-2xl bg-white/5 p-3.5 border border-white/10 space-y-1">
              <div className="font-semibold text-[#ffcb0f]">Factory 1 (Haryana)</div>
              <p className="text-[#a1a1a6]">
                Plot No. 432, Barhi Industrial Estate, Phase 1, Ganaur, Sonipat - 131101,
                Haryana, India
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 p-3.5 border border-white/10 space-y-1">
              <div className="font-semibold text-[#ffcb0f]">Factory 2 (Rajasthan)</div>
              <p className="text-[#a1a1a6]">
                A15, B(1) SF/B, 3-4 RIICO Industrial Area, Phase 1, NH 48, Behror, District
                Kotputli-Behror - 301701, Rajasthan, India
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 px-4 sm:px-6 lg:px-8 text-center text-xs text-[#a1a1a6]">
          Copyright © 2026 Fasten Chemicals. All rights reserved.
        </div>
      </footer>

      {/* ====================================================================
          MOBILE STICKY ACTION BAR (CALL, WHATSAPP, FIND DEALER — 44PX+ TOUCH TARGETS)
         ==================================================================== */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-40">
        <div className="bg-[#1d1d1f]/90 backdrop-blur-xl border border-white/15 rounded-full shadow-2xl p-1.5 grid grid-cols-3 gap-1">
          <a
            href={`tel:${HELPLINE_TEL}`}
            className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 rounded-full text-white text-xs font-semibold"
          >
            <Phone className="w-4 h-4 text-[#ffcb0f]" />
            Call
          </a>
          <a
            href={getWhatsAppUrl('Hello Fasten Chemicals, I need product details.')}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 rounded-full text-white text-xs font-semibold"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => scrollTo('dealers', 'dealers')}
            className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-xs font-bold"
          >
            <MapPin className="w-4 h-4" />
            Find Dealer
          </button>
        </div>
      </div>

      {/* ====================================================================
          MODALS: GLOBAL SEARCH, COMPARE, QUICK SPECS, PROJECT LIGHTBOX
         ==================================================================== */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1c1c1c]/80 backdrop-blur-sm flex items-start justify-center p-4 pt-20"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-200 flex items-center gap-3">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Products, Solutions, TDS/SDS..."
                className="flex-1 text-sm font-medium focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 max-h-80 overflow-y-auto space-y-3">
              {searchResults.products.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    openProductDetail(p.id);
                  }}
                  className="w-full text-left px-3 py-2 rounded-2xl hover:bg-slate-50 flex items-center justify-between text-xs sm:text-sm font-semibold"
                >
                  <span>{p.name}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ffcb0f]/25 text-[#8a6500] text-[10px] font-bold">
                    {p.grade}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {compareModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1c1c1c]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCompareModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#1c1c1c] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold">
                <Scale className="w-5 h-5 text-[#ffcb0f]" />
                Side-by-Side Product Comparison
              </div>
              <button
                type="button"
                onClick={() => setCompareModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-2 pr-4 text-slate-400">Attribute</th>
                    {comparedProducts.map((p) => (
                      <th key={p.id} className="py-2 px-3 font-bold">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    ['Grade', (p) => p.grade],
                    ['Pack Size', (p) => p.packSize],
                    ['Colour', (p) => p.colour],
                    ['Best For', (p) => p.bestFor],
                    ['Suitability', (p) => p.suitabilityTag]
                  ].map(([label, getter]) => (
                    <tr key={label}>
                      <td className="py-2.5 pr-4 font-semibold text-slate-500">{label}</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="py-2.5 px-3 font-medium">
                          {getter(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {specModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1c1c1c]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSpecModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#1c1c1c] text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#ffcb0f]">
                  {specModal.grade} • {specModal.packSize}
                </span>
                <h3 className="text-lg font-bold">{specModal.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSpecModal(null)}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 grid sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 rounded-3xl tile-studio-bg p-5 flex items-center justify-center border border-slate-200">
                <FastenBagVisual product={specModal} className="w-36 h-52" />
              </div>
              <div className="sm:col-span-7 space-y-4">
                <p className="text-xs sm:text-sm text-slate-600">{specModal.quickAnswer}</p>
                <div className="rounded-2xl bg-[#f7f7f7] p-4 space-y-1.5 text-xs">
                  <div>
                    <strong>Best For:</strong> {specModal.bestFor}
                  </div>
                  <div>
                    <strong>Pack Size:</strong> {specModal.packSize}
                  </div>
                  <div>
                    <strong>Colour:</strong> {specModal.colour}
                  </div>
                  <div>
                    <strong>Specs:</strong> Refer to official Product TDS
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = specModal.id;
                      setSpecModal(null);
                      openProductDetail(targetId);
                    }}
                    className="flex-1 py-3 px-4 rounded-full bg-[#1c1c1c] text-white text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    Open Full Product Page
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={getWhatsAppUrl(
                      `Hello Fasten Chemicals, please share TDS & price for ${specModal.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-full bg-[#ffcb0f] text-[#1c1c1c] text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {sampleModalProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#1c1c1c]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSampleModalProduct(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#1d1d1f] text-white p-5 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-bold uppercase text-[#ffcb0f]">
                  Request Site Sample
                </div>
                <h3 className="text-base font-bold">{sampleModalProduct.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSampleModalProduct(null)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSampleSent(true);
              }}
              className="p-6 space-y-3"
            >
              <input
                type="text"
                required
                value={sampleForm.name}
                onChange={(e) => setSampleForm((s) => ({ ...s, name: e.target.value }))}
                placeholder="Your Full Name *"
                className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs sm:text-sm"
              />
              <input
                type="tel"
                required
                value={sampleForm.phone}
                onChange={(e) => setSampleForm((s) => ({ ...s, phone: e.target.value }))}
                placeholder="Mobile Number *"
                className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs sm:text-sm"
              />
              <input
                type="text"
                required
                value={sampleForm.city}
                onChange={(e) => setSampleForm((s) => ({ ...s, city: e.target.value }))}
                placeholder="Site City / Pincode *"
                className="w-full h-11 px-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] text-xs sm:text-sm"
              />
              <button
                type="submit"
                className="btn-shimmer w-full min-h-[44px] py-3 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-xs font-bold"
              >
                Submit Sample Request
              </button>
              {sampleSent && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800">
                  Sample request registered for {sampleModalProduct.name}. Our technical team
                  will coordinate dispatch.
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {cookieVisible && (
        <div className="fixed bottom-20 md:bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-30 rounded-2xl bg-[#1d1d1f]/95 text-white p-4 shadow-2xl border border-white/15 flex items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-[11px] text-[#d2d2d7]">
            <Cookie className="w-4 h-4 text-[#ffcb0f] shrink-0 mt-0.5" />
            <span>
              We use essential cookies to improve your browsing experience in line with DPDP
              Act 2023.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCookieVisible(false)}
            className="px-3.5 py-1.5 rounded-full bg-[#ffcb0f] text-[#1d1d1f] text-[11px] font-bold shrink-0"
          >
            Accept
          </button>
        </div>
      )}

      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="hidden md:flex fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-[#1d1d1f] hover:bg-[#ffcb0f] text-[#ffcb0f] hover:text-[#1d1d1f] shadow-lg items-center justify-center transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}