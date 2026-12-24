/**
 * Neon Global Trade — Structured Domain Data
 *
 * Compliance note:
 * - Zero fabricated metrics, awards, certifications, office addresses, or testimonials.
 * - Structural numbers (e.g., 6 product categories, 5 freight services, 8 operations stages)
 *   reflect the actual scope of capabilities modeled in this platform.
 * - HS Code references reflect public WCO Harmonized System chapter headings for orientation
 *   only and are explicitly marked as non-binding.
 */

export const BRAND = {
  name: 'Neon',
  legalName: 'Neon Global Trade',
  tagline: 'International Export, Import & Supply Chain Coordination',
  email: 'trade@neonglobaltrade.com',
  exportEmail: 'exports@neonglobaltrade.com',
  partnersEmail: 'partnerships@neonglobaltrade.com',
  phone: '+1 (000) 000-0100',
  hours: 'Mon – Sat · 09:00 – 18:00 UTC',
  deskLabel: 'Global Trade Coordination Desk (Sample Contact — Configurable)',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about-network' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Global Network', href: '#global-network' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_SLIDES = [
  {
    id: 'aircargo',
    image: '/images/hero-aircargo.jpg',
    alt: 'Wide-body cargo freighter aircraft prepared for loading on an airport tarmac at twilight',
    eyebrow: 'Global Export & Import Desk',
    headline: 'Precision Cross-Border Trade, Coordinated End to End.',
    summary:
      'Neon connects international buyers and verified supply partners through structured procurement, compliant trade documentation, customs coordination, and multi-modal freight execution.',
    highlights: [
      { label: 'Export Coordination', detail: 'Documentation, booking & dispatch' },
      { label: 'Import Management', detail: 'Compliance, clearance & delivery' },
      { label: 'Multi-Modal Freight', detail: 'Sea, air & inland transport' },
    ],
  },
  {
    id: 'warehouse',
    image: '/images/hero-warehouse.jpg',
    alt: 'High-bay modern international logistics warehouse with organized pallet racking',
    eyebrow: 'Integrated Supply Chain Control',
    headline: 'Transparent Procurement Through Final Mile Distribution.',
    summary:
      'From supplier identification and commercial term alignment to bonded storage coordination and final delivery confirmation, every milestone stays visible to your team.',
    highlights: [
      { label: 'Supplier Sourcing', detail: 'Multi-category vetting process' },
      { label: 'Storage & Staging', detail: 'Consolidation & inventory care' },
      { label: 'Single Point of Contact', detail: 'Clear milestone reporting' },
    ],
  },
  {
    id: 'maritime',
    image: '/images/hero-maritime.svg',
    alt: 'Stylized maritime shipping corridor showing a modern container vessel and global trade arcs',
    eyebrow: 'Ocean Freight & Trade Corridors',
    headline: 'Disciplined Sea Freight & Customs Readiness Across Markets.',
    summary:
      'Structured FCL and LCL maritime planning aligned with Bill of Lading accuracy, HS tariff preparation, and destination broker handoffs across key international trade lanes.',
    highlights: [
      { label: 'FCL / LCL Planning', detail: 'Carrier scheduling & sealing' },
      { label: 'HS Classification Support', detail: 'Tariff readiness guidance' },
      { label: 'Quality Verification', detail: 'Pre-shipment specification checks' },
    ],
  },
];

export const SERVICES = [
  {
    id: 'sea-freight',
    title: 'Sea Freight',
    icon: 'Ship',
    mode: 'Ocean Cargo',
    shortDesc:
      'Structured FCL and LCL ocean shipment coordination aligned with carrier schedules, port cut-offs, and container loading standards.',
    capabilities: [
      'Full Container Load (FCL) & Less-than-Container Load (LCL) coordination',
      'Port-to-port and door-to-port booking management',
      'Container sealing, stuffing oversight, and Bill of Lading alignment',
      'Transshipment routing visibility and arrival notice coordination',
    ],
  },
  {
    id: 'air-freight',
    title: 'Air Freight',
    icon: 'Plane',
    mode: 'Express & Standard Air',
    shortDesc:
      'Responsive air cargo planning for urgent components, high-value merchandise, and time-critical commercial replenishments.',
    capabilities: [
      'Consolidated and direct air freight booking support',
      'Master and House Airway Bill (MAWB/HAWB) documentation review',
      'Airport-to-airport and priority delivery coordination',
      'Packaging and volumetric weight compliance verification',
    ],
  },
  {
    id: 'land-transport',
    title: 'Land Transportation',
    icon: 'Truck',
    mode: 'Road & Rail Inland',
    shortDesc:
      'Reliable inland haulage linking manufacturing facilities, inland container depots, ports, and final commercial warehouses.',
    capabilities: [
      'First-mile factory pickup and port drayage scheduling',
      'Cross-border trucking and intermodal rail coordination',
      'Full-truckload (FTL) and part-load dispatch options',
      'Proof-of-delivery handoff and route exception communication',
    ],
  },
  {
    id: 'warehouse-distribution',
    title: 'Warehouse & Distribution',
    icon: 'Warehouse',
    mode: 'Storage & Fulfillment',
    shortDesc:
      'Coordinated cargo staging, short- and medium-term storage, consolidation, palletization, and regional onward distribution.',
    capabilities: [
      'Receiving inspection, tally checks, and inventory logging',
      'Palletization, relabeling, and export crating preparation',
      'Multi-supplier consolidation prior to container dispatch',
      'Scheduled regional distribution to buyers and retailers',
    ],
  },
  {
    id: 'customs-clearance',
    title: 'Custom Clearance',
    icon: 'ShieldCheck',
    mode: 'Regulatory Compliance',
    shortDesc:
      'Proactive import and export clearance coordination alongside licensed customs brokers to minimize avoidable port delays.',
    capabilities: [
      'Pre-arrival documentation review and discrepancy checks',
      'HS Code classification support and origin rule verification',
      'Import/export declaration filing coordination',
      'Duties, taxes, and regulatory hold resolution communication',
    ],
  },
];

export const PRODUCT_CATEGORIES = [
  {
    id: 'agricultural',
    name: 'Agricultural Products',
    image: '/images/prod-agriculture.svg',
    alt: 'Export-grade grains, pulses, and coffee beans in woven sacks beside grading trays',
    hsPreview: 'HS Ch. 07 – 12',
    group: 'Commodities',
    summary:
      'Grains, pulses, oilseeds, spices, dry goods, and processed food ingredients sourced with lot-level grading and phytosanitary documentation coordination.',
    examples: ['Grains & Rice', 'Pulses & Lentils', 'Whole Spices', 'Processed Ingredients'],
  },
  {
    id: 'machinery',
    name: 'Industrial Machinery',
    image: '/images/prod-machinery.svg',
    alt: 'Precision CNC industrial equipment and steel components in a modern plant',
    hsPreview: 'HS Ch. 84',
    group: 'Industrial',
    summary:
      'Production equipment, packaging machines, pumps, compressors, and spare assemblies sourced to technical drawing and voltage specifications.',
    examples: ['Packaging Systems', 'CNC & Tooling', 'Pumps & Valves', 'OEM Spare Parts'],
  },
  {
    id: 'textiles',
    name: 'Textiles & Garments',
    image: '/images/prod-textiles.jpg',
    alt: 'Rolled bolts of woven cotton, linen, and navy technical fabrics on inspection shelves',
    hsPreview: 'HS Ch. 50 – 63',
    group: 'Apparel & Fabrics',
    summary:
      'Woven and knitted fabrics, home textiles, workwear, and finished apparel lines aligned with GSM specs, shade matching, and export carton packing.',
    examples: ['Cotton & Linen Fabrics', 'Home Textiles', 'Workwear & Apparel', 'Technical Weaves'],
  },
  {
    id: 'electronics',
    name: 'Electronics & Electrical Products',
    image: '/images/prod-electronics.jpg',
    alt: 'Precision electronic circuit boards, transformers, and switchgear assemblies on inspection bench',
    hsPreview: 'HS Ch. 85',
    group: 'Industrial',
    summary:
      'Switchgear, wiring accessories, power components, LED lighting assemblies, and industrial control modules handled with ESD-safe export packaging.',
    examples: ['Switchgear & Panels', 'Power Assemblies', 'LED Systems', 'Control Components'],
  },
  {
    id: 'raw-materials',
    name: 'Raw Materials',
    image: '/images/prod-rawmaterials.svg',
    alt: 'Stacked aluminum ingots, copper coils, and steel sheets inside an orderly depot',
    hsPreview: 'HS Ch. 25 – 40, 72 – 76',
    group: 'Commodities',
    summary:
      'Industrial minerals, polymer resins, structural steel, aluminum stock, and packaging substrates coordinated with batch certificates and bulk freight terms.',
    examples: ['Aluminum & Copper Stock', 'Structural Steel', 'Polymer Resins', 'Packaging Materials'],
  },
  {
    id: 'consumer-goods',
    name: 'Consumer Goods',
    image: '/images/prod-consumer.jpg',
    alt: 'Uniform unbranded kraft export cartons and shrink-wrapped palletized goods in a staging bay',
    hsPreview: 'HS Ch. 33 – 96',
    group: 'Retail & FMCG',
    summary:
      'Household essentials, kitchenware, hardware, personal care items, and retail-ready packaged products prepared for distributor and wholesale import.',
    examples: ['Household Essentials', 'Kitchenware', 'Hardware & Tools', 'Retail-Ready Packs'],
  },
];

export const PROCUREMENT_SOLUTIONS = [
  {
    id: 'global-sourcing',
    icon: 'Globe',
    title: 'Global Supplier Sourcing',
    description:
      'Identify suitable manufacturing and export supply partners across international markets aligned with your target product specification and volume.',
  },
  {
    id: 'product-procurement',
    icon: 'PackageCheck',
    title: 'Product Procurement',
    description:
      'Structured end-to-end purchasing execution from initial RFQ preparation through sample review, technical confirmation, and order placement.',
  },
  {
    id: 'supplier-identification',
    icon: 'SearchCheck',
    title: 'Supplier Identification',
    description:
      'Screen candidate vendors on production capability, export readiness, documentation discipline, and responsiveness before shortlisting.',
  },
  {
    id: 'price-negotiation',
    icon: 'Scale',
    title: 'Price Negotiation Support',
    description:
      'Commercial benchmarking across comparable quotes, MOQ alignment, payment milestone structuring, and Incoterm cost clarity.',
  },
  {
    id: 'bulk-procurement',
    icon: 'Boxes',
    title: 'Bulk Order Procurement',
    description:
      'Coordinate multi-container and recurring replenishment contracts with staged dispatch schedules and production milestone check-ins.',
  },
  {
    id: 'purchase-coordination',
    icon: 'ClipboardList',
    title: 'Purchase Coordination',
    description:
      'Consolidate supplier follow-ups, packing lists, inspection bookings, and shipment handover instructions under one disciplined workflow.',
  },
];

export const PROCUREMENT_NETWORK_REASONS = [
  {
    title: 'Verified Supplier Information',
    detail:
      'We document business registration details, stated manufacturing scope, and export contact records prior to introducing a supplier to active buyer enquiries.',
  },
  {
    title: 'Competitive Sourcing',
    detail:
      'Comparative RFQ evaluation helps buyers weigh unit pricing alongside lead times, packaging terms, freight impact, and total landed cost considerations.',
  },
  {
    title: 'Multi-Category Coverage',
    detail:
      'Coordinate diverse product lines — from raw materials and machinery to consumer goods — through a unified trade desk instead of fragmented agents.',
  },
  {
    title: 'Professional Coordination',
    detail:
      'Clear schedules, structured commercial documentation, and proactive exception tracking reduce misunderstandings between overseas buyers and exporters.',
  },
  {
    title: 'Transparent Communication',
    detail:
      'Honest reporting on lead-time changes, inspection notes, port schedules, and cost adjustments keeps stakeholders aligned at every trade stage.',
  },
];

export const TRADE_DOCUMENTS = [
  {
    id: 'commercial-invoice',
    code: 'DOC-01',
    title: 'Commercial Invoice',
    shortDesc: 'Primary financial and customs valuation record for cross-border shipments.',
    purpose:
      'Establishes the contractual value of goods between exporter and importer and serves as the core reference document for customs duty assessment and trade settlement.',
    keyFields: [
      'Exporter & consignee legal names and addresses',
      'Detailed goods description, quantity, unit price & currency',
      'Applicable Incoterm (e.g., FOB, CIF, DDP) and payment terms',
      'HS tariff code reference and country of origin',
    ],
    stage: 'Prepared prior to export clearance & cargo dispatch',
  },
  {
    id: 'packing-list',
    code: 'DOC-02',
    title: 'Packing List',
    shortDesc: 'Itemized breakdown of package counts, weights, dimensions, and markings.',
    purpose:
      'Enables carriers, warehouse teams, quality inspectors, and customs officers to reconcile physical cargo against the commercial invoice without opening every carton.',
    keyFields: [
      'Carton, pallet, or crate count and shipping marks',
      'Net weight, gross weight, and cubic volume (CBM)',
      'Item-level SKU or product description per package',
      'Container and seal numbers once stuffed',
    ],
    stage: 'Generated after final export packing & tally',
  },
  {
    id: 'certificate-of-origin',
    code: 'DOC-03',
    title: 'Certificate of Origin',
    shortDesc: 'Official declaration identifying the country where goods were produced or manufactured.',
    purpose:
      'Supports origin verification at destination customs and helps establish eligibility under applicable bilateral or regional preferential trade arrangements.',
    keyFields: [
      'Exporter, producer, and consignee details',
      'Country of origin and origin criterion statement',
      'Invoice number, transport mode, and goods description',
      'Authorized issuing chamber or authority attestation',
    ],
    stage: 'Issued prior to arrival at destination port',
  },
  {
    id: 'bol-awb',
    code: 'DOC-04',
    title: 'Bill of Lading / Airway Bill',
    shortDesc: 'Carrier contract of carriage and shipment receipt for sea or air cargo.',
    purpose:
      'Confirms receipt of cargo by the carrier, specifies routing and freight terms, and governs delivery release at destination (Bill of Lading for ocean; Airway Bill for air).',
    keyFields: [
      'Shipper, consignee, and notify party records',
      'Port/airport of loading, discharge, and vessel/flight details',
      'Freight prepaid vs. collect designation',
      'Cargo description, weight, and package count',
    ],
    stage: 'Issued by carrier upon cargo acceptance / sailing',
  },
  {
    id: 'doc-guidance',
    code: 'DOC-05',
    title: 'Export / Import Documentation Guidance',
    shortDesc: 'Checklist-driven pre-shipment review to minimize customs holds and rework.',
    purpose:
      'Aligns every supporting record — such as phytosanitary papers, test sheets, or material safety documents — with destination-country import expectations before goods ship.',
    keyFields: [
      'Draft document cross-check for value and quantity mismatches',
      'Destination-specific labeling and language review checklist',
      'Pre-alert pack assembly for broker and consignee',
      'Amendment tracking before carrier manifest cut-off',
    ],
    stage: 'Active from order confirmation through release',
  },
];

export const CUSTOMS_PILLARS = [
  {
    icon: 'FileCheck2',
    title: 'Customs Clearance Coordination',
    description:
      'Structured communication between exporters, consignees, and licensed customs brokers to lodge accurate declarations ahead of vessel or flight arrival.',
  },
  {
    icon: 'BookOpenCheck',
    title: 'Import / Export Regulations',
    description:
      'Practical orientation to documentation requirements, restricted-goods checks, and labeling expectations across major destination jurisdictions.',
  },
  {
    icon: 'Hash',
    title: 'HS Code Classification Support',
    description:
      'Reference-level Harmonized System heading alignment based on product material, function, and composition to assist broker confirmation.',
  },
  {
    icon: 'Calculator',
    title: 'Duties & Tax Information',
    description:
      'Guidance on understanding how customs value, freight, insurance, tariff bands, and applicable VAT/GST structures interact in landed cost planning.',
  },
];

export const HS_REFERENCE_CHAPTERS = [
  { chapter: '07–12', category: 'Agricultural & Vegetable Products', note: 'Edible vegetables, coffee, tea, spices, cereals, oil seeds' },
  { chapter: '25–40', category: 'Minerals, Chemicals & Polymers', note: 'Salt, industrial minerals, organic chemicals, plastics & rubber' },
  { chapter: '50–63', category: 'Textiles & Apparel Articles', note: 'Cotton, synthetic filaments, woven fabrics, home textiles, garments' },
  { chapter: '72–76', category: 'Base Metals & Semi-Finished Stock', note: 'Iron, steel, copper, nickel, aluminum sheets, bars, and coils' },
  { chapter: '84', category: 'Industrial Machinery & Parts', note: 'Boilers, engines, pumps, CNC machines, packaging & plant equipment' },
  { chapter: '85', category: 'Electrical & Electronic Equipment', note: 'Motors, transformers, switchgear, lighting, control apparatus' },
];

export const QUALITY_ASSURANCE_STEPS = [
  {
    step: '01',
    icon: 'Microscope',
    title: 'Product Quality Inspection',
    description:
      'Structured visual, dimensional, and functional checks aligned to the agreed purchase order tolerances and defect classification criteria.',
  },
  {
    step: '02',
    icon: 'Building2',
    title: 'Supplier Quality Verification',
    description:
      'Preliminary evaluation of a supplier’s production workflow, hygiene or housekeeping discipline, and quality-record consistency prior to bulk orders.',
  },
  {
    step: '03',
    icon: 'Ruler',
    title: 'Specification Checks',
    description:
      'Verify material grades, finishes, electrical ratings, GSM weights, labeling copy, and accessories directly against buyer-approved specs.',
  },
  {
    step: '04',
    icon: 'Package',
    title: 'Packaging Standards',
    description:
      'Assess carton strength, moisture barriers, pallet strapping, cushioning, and shipping marks to withstand long-haul ocean or air transit.',
  },
  {
    step: '05',
    icon: 'CheckCircle2',
    title: 'Pre-Shipment Inspection',
    description:
      'Final random sampling check and photo-documented loading review performed before container sealing and carrier dispatch.',
  },
];

export const SUPPLY_CHAIN_OPERATIONS = [
  {
    step: 1,
    title: 'Product Sourcing',
    icon: 'Search',
    detail: 'Align product specs, target quantities, destination standards, and shortlist capable supply partners.',
  },
  {
    step: 2,
    title: 'Supplier Coordination',
    icon: 'Handshake',
    detail: 'Confirm samples, production schedules, packaging artwork, and commercial terms with selected vendors.',
  },
  {
    step: 3,
    title: 'Purchase Management',
    icon: 'ClipboardCheck',
    detail: 'Track purchase orders, production milestones, quality check bookings, and pre-dispatch readiness.',
  },
  {
    step: 4,
    title: 'Export Documentation',
    icon: 'FileText',
    detail: 'Compile Commercial Invoice, Packing List, origin filings, and carrier shipping instructions.',
  },
  {
    step: 5,
    title: 'Customs Clearance',
    icon: 'ShieldCheck',
    detail: 'Coordinate broker filings, HS code checks, duties preparation, and release authorizations.',
  },
  {
    step: 6,
    title: 'International Shipping',
    icon: 'Ship',
    detail: 'Execute ocean, air, or cross-border overland transit with milestone updates and pre-alerts.',
  },
  {
    step: 7,
    title: 'Warehousing',
    icon: 'Warehouse',
    detail: 'Receive, tally, store, consolidate, or re-palletize cargo at designated staging facilities.',
  },
  {
    step: 8,
    title: 'Final Delivery',
    icon: 'Truck',
    detail: 'Schedule inland dispatch to consignee docks and confirm signed proof of delivery.',
  },
];

export const TRADE_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Submit Enquiry',
    detail: 'Share your import, export, procurement, or freight request through our online Trade Desk.',
  },
  {
    step: '02',
    title: 'Share Requirements',
    detail: 'Outline product specifications, quantities, target Incoterms, origin/destination, and timeline.',
  },
  {
    step: '03',
    title: 'Supplier / Buyer Coordination',
    detail: 'Neon matches requirements, validates commercial readiness, and aligns technical expectations.',
  },
  {
    step: '04',
    title: 'Quotation & Confirmation',
    detail: 'Receive structured pricing, shipping options, and terms for review and written order confirmation.',
  },
  {
    step: '05',
    title: 'Documentation & Shipment',
    detail: 'Prepare export/import paperwork, conduct pre-shipment checks, and dispatch via sea, air, or land.',
  },
  {
    step: '06',
    title: 'Delivery & Follow-up',
    detail: 'Confirm customs release, final delivery handoff, and post-shipment review for future orders.',
  },
];

export const WAREHOUSING_CAPABILITIES = [
  {
    icon: 'Layers',
    title: 'Warehouse Coordination',
    description:
      'Align receiving slots, dock scheduling, and handover procedures with third-party and port-adjacent logistics facilities.',
  },
  {
    icon: 'ScanLine',
    title: 'Inventory Handling',
    description:
      'Batch logging, carton-count verification, segregation by SKU or purchase order, and exception reporting upon receipt.',
  },
  {
    icon: 'Archive',
    title: 'Cargo Storage',
    description:
      'Organized dry, palletized, and export-staged cargo storage designed to protect goods awaiting consolidation or dispatch.',
  },
  {
    icon: 'Route',
    title: 'Distribution Management',
    description:
      'Coordinate multi-drop regional deliveries, partial releases, and retail or industrial replenishment schedules.',
  },
  {
    icon: 'Radar',
    title: 'Shipment Tracking Coordination',
    description:
      'Consolidated status checkpoints across carrier bookings, port departures, warehouse receipts, and final delivery confirmation.',
  },
];

export const TRADE_CORRIDORS = [
  {
    region: 'Asia-Pacific',
    focus: 'Manufacturing inputs, industrial machinery, electronics, textiles, and agricultural commodities.',
  },
  {
    region: 'Middle East & Gulf',
    focus: 'Transshipment coordination, consumer goods distribution, building materials, and industrial spares.',
  },
  {
    region: 'Europe',
    focus: 'Precision equipment, retail-ready goods, specialty materials, and compliance-focused import handling.',
  },
  {
    region: 'Africa',
    focus: 'Machinery, agricultural trade, consumer staples, and multimodal port-to-inland distribution.',
  },
  {
    region: 'The Americas',
    focus: 'Cross-ocean ocean/air procurement, bulk commodities, industrial components, and distributor replenishment.',
  },
];

export const WHY_CHOOSE_NEON = [
  {
    icon: 'Briefcase',
    title: 'Professional Approach',
    description:
      'Structured RFQs, clear commercial documentation, and disciplined follow-through aligned with international corporate expectations.',
  },
  {
    icon: 'Globe2',
    title: 'Global Connectivity',
    description:
      'Coordinated access across buyer and supplier corridors spanning Asia-Pacific, Middle East, Europe, Africa, and the Americas.',
  },
  {
    icon: 'Award',
    title: 'Quality Focus',
    description:
      'Specification confirmation, packaging checks, and pre-shipment inspection routines embedded into every active order flow.',
  },
  {
    icon: 'MessageSquareText',
    title: 'Transparent Communication',
    description:
      'Direct updates on schedules, pricing components, documentation gaps, and logistics milestones without hidden surprises.',
  },
  {
    icon: 'SlidersHorizontal',
    title: 'Customer Solutions',
    description:
      'Flexible trade structures adapted to one-time project imports, seasonal orders, or recurring multi-category procurement.',
  },
  {
    icon: 'Clock3',
    title: 'Reliable Coordination',
    description:
      'Consistent alignment across vendors, inspectors, freight forwarders, brokers, and receiving warehouses under one desk.',
  },
];

export const FEEDBACK_PILLARS = [
  {
    id: 'communication',
    title: 'Documentation & Communication',
    prompt: 'Accuracy of commercial invoices, packing lists, pre-alerts, and responsiveness from the Trade Desk.',
    status: 'Open for Verified Review',
  },
  {
    id: 'procurement',
    title: 'Procurement & Quality Alignment',
    prompt: 'Supplier readiness, specification matching, packaging standards, and pre-shipment inspection clarity.',
    status: 'Open for Verified Review',
  },
  {
    id: 'logistics',
    title: 'Logistics & Delivery Coordination',
    prompt: 'Smoothness of freight booking, customs broker handoffs, warehouse staging, and delivery scheduling.',
    status: 'Open for Verified Review',
  },
];
