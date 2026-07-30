import { Category, GalleryImage } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Building Material', slug: 'building-material', order_index: 0, description: 'High-grade structural materials and steel reinforcement for commercial and residential foundations.' },
  { id: 'cat-2', name: 'Construction Building Finishing', slug: 'construction-building-finishing', order_index: 1, description: 'Premium wall cladding, plastering, exterior rendering, and facade treatments.' },
  { id: 'cat-3', name: 'External & Interior Designs', slug: 'external-interior-designs', order_index: 2, description: 'Comprehensive architectural concepts, 3D renderings, and spatial planning.' },
  { id: 'cat-4', name: 'Tiles (Matt, Glossy & Anti Scratch)', slug: 'tiles-matt-glossy-anti-scratch', order_index: 3, description: 'Large-format porcelain, anti-scratch non-slip tiles, glossy ceramics, and mosaic accents.' },
  { id: 'cat-5', name: 'Marble, Granite & Stones', slug: 'marble-granite-stones', order_index: 4, description: 'Imported Italian marble slabs, polished granite counter surfaces, and natural stone veneer.' },
  { id: 'cat-6', name: 'Sanitaries', slug: 'sanitaries', order_index: 5, description: 'Modern freestanding bathtubs, rainfall showers, wall-hung toilets, and brassware faucets.' },
  { id: 'cat-7', name: 'Pool Equipments', slug: 'pool-equipments', order_index: 6, description: 'Infinity pool pumps, underwater LED lighting, filtration systems, and deck accessories.' },
  { id: 'cat-8', name: 'Wood (Doors, Kitchens, Offices & TV Stands)', slug: 'wood-doors-kitchens-offices-tv-stands', order_index: 7, description: 'Custom solid teak & walnut doors, fitted modular kitchens, executive office furniture, and media walls.' },
  { id: 'cat-9', name: 'PVC / UPVC', slug: 'pvc-upvc', order_index: 8, description: 'Weatherproof UPVC window frames, decorative PVC ceiling panels, and acoustic wall fluting.' },
  { id: 'cat-10', name: 'Interior & Exterior Designs', slug: 'interior-exterior-designs', order_index: 9, description: 'Luxury villa interiors, outdoor pergola setups, and landscape architectural finishing.' },
  { id: 'cat-11', name: 'Kitchen Accessories', slug: 'kitchen-accessories', order_index: 10, description: 'Smart pull-out pantry organizers, induction hobs, undermount quartz sinks, and cutlery drawers.' },
  { id: 'cat-12', name: 'Hardware Accessories', slug: 'hardware-accessories', order_index: 11, description: 'Precision magnetic locks, brushed gold door handles, concealed hinges, and glass clamps.' },
  { id: 'cat-13', name: 'Fabrics, Curtains, Blinds & Wallpapers', slug: 'fabrics-curtains-blinds-wallpapers', order_index: 12, description: 'Motorized blackout drapes, textured linen sheer curtains, acoustic acoustic velvet, and metallic wallpapers.' },
  { id: 'cat-14', name: 'Furnitures (Home, Restaurant, Hotel & School)', slug: 'furnitures-home-restaurant-hotel-school', order_index: 13, description: 'Bespoke lounge sofas, dining sets, restaurant booths, hotel suite bedding, and ergonomic desk solutions.' },
  { id: 'cat-15', name: 'Automatic Doors / Tempered Glass & Aluminum', slug: 'automatic-doors-tempered-glass-aluminum', order_index: 14, description: 'Sensor-driven glass sliding entrances, frameless shower enclosures, and slimline aluminum facades.' },
  { id: 'cat-16', name: 'Lights (Magnetic Rail & Spot Lights)', slug: 'lights-magnetic-rail-spot-lights', order_index: 15, description: 'Recessed magnetic track lights, warm architectural spotlights, linear LED strips, and designer pendants.' },
];

export const DEFAULT_IMAGES: GalleryImage[] = [
  // Building Material
  {
    id: 'img-1-1',
    category_id: 'cat-1',
    title: 'High-Tensile Steel & Structural Beams',
    url: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-1-2',
    category_id: 'cat-1',
    title: 'Precision Cement & Foundation Supplies',
    url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Construction Building Finishing
  {
    id: 'img-2-1',
    category_id: 'cat-2',
    title: 'Architectural Exterior Render & Cladding',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-2-2',
    category_id: 'cat-2',
    title: 'Commercial Facade Finishing',
    url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // External & Interior Designs
  {
    id: 'img-3-1',
    category_id: 'cat-3',
    title: 'Modern Minimalist Villa Interior Conceptualization',
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-3-2',
    category_id: 'cat-3',
    title: 'Contemporary Residential Courtyard Design',
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Tiles (Matt, Glossy & Anti Scratch)
  {
    id: 'img-4-1',
    category_id: 'cat-4',
    title: 'Anti-Scratch Matt Porcelain Floor Tiles',
    url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-4-2',
    category_id: 'cat-4',
    title: 'Glossy Calacatta Porcelain Wall & Floor Tiles',
    url: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Marble, Granite & Stones
  {
    id: 'img-5-1',
    category_id: 'cat-5',
    title: 'Italian Carrara Bookmatched Marble Slab',
    url: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-5-2',
    category_id: 'cat-5',
    title: 'Black Granite Kitchen Island Countertop',
    url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Sanitaries
  {
    id: 'img-6-1',
    category_id: 'cat-6',
    title: 'Freestanding Oval Bathtub with Brushed Gold Hardware',
    url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-6-2',
    category_id: 'cat-6',
    title: 'Contemporary Double Vanity & Rainfall Shower Set',
    url: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Pool Equipments
  {
    id: 'img-7-1',
    category_id: 'cat-7',
    title: 'Luxury Villa Infinity Pool with Underwater Smart Lighting',
    url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-7-2',
    category_id: 'cat-7',
    title: 'Commercial Pool Filtration & Decking Accessories',
    url: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Wood (Doors, Kitchens, Offices & TV Stands)
  {
    id: 'img-8-1',
    category_id: 'cat-8',
    title: 'Bespoke Solid Teak Pivot Main Door',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-8-2',
    category_id: 'cat-8',
    title: 'Modern Walnut Fitted Kitchen Cabinetry',
    url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },
  {
    id: 'img-8-3',
    category_id: 'cat-8',
    title: 'Custom Floating TV Console & Media Wall',
    url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    order_index: 2,
  },

  // PVC / UPVC
  {
    id: 'img-9-1',
    category_id: 'cat-9',
    title: 'Insulated Double-Glazed UPVC Window Frames',
    url: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-9-2',
    category_id: 'cat-9',
    title: 'Acoustic PVC Fluted Wall Panels',
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Interior & Exterior Designs
  {
    id: 'img-10-1',
    category_id: 'cat-10',
    title: 'Open-Concept Penthouse Lounge & Dining Area',
    url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-10-2',
    category_id: 'cat-10',
    title: 'Outdoor Teak Decking & Pergola Lounge',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Kitchen Accessories
  {
    id: 'img-11-1',
    category_id: 'cat-11',
    title: 'Smart Pull-Out Pantry & Concealed Storage Systems',
    url: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-11-2',
    category_id: 'cat-11',
    title: 'Matt Black Undermount Quartz Sink & Mixer Tap',
    url: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Hardware Accessories
  {
    id: 'img-12-1',
    category_id: 'cat-12',
    title: 'Brushed Brass Precision Door Handles & Locks',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-12-2',
    category_id: 'cat-12',
    title: 'Concealed Cabinet Hinges & Soft-Close Mechanisms',
    url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Fabrics, Curtains, Blinds & Wallpapers
  {
    id: 'img-13-1',
    category_id: 'cat-13',
    title: 'Motorized Floor-to-Ceiling Linen Drapes',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-13-2',
    category_id: 'cat-13',
    title: 'Textured Damask & Metallic Accent Wallpapers',
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Furnitures (Home, Restaurant, Hotel & School)
  {
    id: 'img-14-1',
    category_id: 'cat-14',
    title: 'Luxury Italian Curved Bouclé Sectional Sofa',
    url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-14-2',
    category_id: 'cat-14',
    title: 'Bespoke Restaurant Dining Seating & Leather Booths',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },
  {
    id: 'img-14-3',
    category_id: 'cat-14',
    title: 'Hotel Suite Bedroom Set with Integrated Lighting',
    url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    order_index: 2,
  },

  // Automatic Doors / Tempered Glass & Aluminum
  {
    id: 'img-15-1',
    category_id: 'cat-15',
    title: 'Sensor-Activated Commercial Glass Sliding Entryway',
    url: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-15-2',
    category_id: 'cat-15',
    title: 'Frameless Tempered Glass Shower Enclosure',
    url: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },

  // Lights (Magnetic Rail & Spot Lights)
  {
    id: 'img-16-1',
    category_id: 'cat-16',
    title: 'Recessed Black Magnetic Track Lighting System',
    url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80',
    order_index: 0,
  },
  {
    id: 'img-16-2',
    category_id: 'cat-16',
    title: 'Architectural Ceiling Spotlights & COB Linear LED Strips',
    url: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80',
    order_index: 1,
  },
];
