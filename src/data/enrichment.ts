import brandsRaw from './brandsRaw.json';
import { MODEL_OVERRIDES } from './modelOverrides';
import type { BrandInfo, BrandRaw, EnrichedProduct, RawProduct, WatchSpecs } from '../types/catalog';

interface ReferenceTemplate {
  originalModel: string;
  originalReference: string;
  collection: string;
  tagline: string;
  specs: WatchSpecs;
}

interface BrandProfile {
  origin: string;
  founded: string;
  tagline: string;
  signatureCollection: string;
  heritageNote: string;
  references: ReferenceTemplate[];
}

const BRAND_PROFILES: Record<string, BrandProfile> = {
  rolex: {
    origin: 'Geneva, Switzerland',
    founded: '1905',
    tagline: 'A Crown for Every Achievement.',
    signatureCollection: 'Submariner · Daytona · GMT-Master II',
    heritageNote:
      'Engineered with 904L Oystersteel tolerances, scratch-proof sapphire crystals with 2.5× Cyclops magnification, and clone-grade automatic calibers regulated for daily precision.',
    references: [
      {
        originalModel: 'Rolex Submariner Date "Hulk"',
        originalReference: 'Ref. 116610LV',
        collection: 'Submariner',
        tagline: 'Emerald sunburst dial and unidirectional green Cerachrom ceramic bezel.',
        specs: {
          movement: 'Super Clone Calibre 3135 Automatic (28,800 vph)',
          caseMaterial: '904L Oystersteel, brushed & mirror-polished flanks',
          diameter: '40 mm × 12.8 mm',
          crystal: 'Scratch-resistant Sapphire with 2.5× AR Cyclops',
          waterResistance: '50m Daily Waterproof (Gasket Sealed)',
          powerReserve: '48 Hours',
          bracelet: 'Oyster 3-Link 904L Steel with Glidelock Clasp',
        },
      },
      {
        originalModel: 'Rolex Cosmograph Daytona "Panda"',
        originalReference: 'Ref. 126500LN',
        collection: 'Cosmograph Daytona',
        tagline: 'Iconic motorsport chronograph with black Cerachrom tachymeter scale.',
        specs: {
          movement: 'Super Clone Calibre 4131 Column-Wheel Chronograph',
          caseMaterial: '904L Oystersteel with Monobloc Ceramic Bezel',
          diameter: '40 mm × 11.9 mm',
          crystal: 'Flat Sapphire Crystal with Anti-Reflective Coating',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '72 Hours',
          bracelet: 'Oyster 3-Link with Polished Center Links & Easylink',
        },
      },
      {
        originalModel: 'Rolex GMT-Master II "Pepsi"',
        originalReference: 'Ref. 126710BLRO',
        collection: 'GMT-Master II',
        tagline: 'Bi-color 24-hour Cerachrom bezel designed for transcontinental aviators.',
        specs: {
          movement: 'Super Clone Calibre 3285 True Independent GMT',
          caseMaterial: '904L Oystersteel with Bidirectional 24h Ceramic Bezel',
          diameter: '40 mm × 12.1 mm',
          crystal: 'Sapphire Crystal with AR Cyclops Lens',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '70 Hours',
          bracelet: '5-Link Jubilee 904L Steel with Oysterlock Clasp',
        },
      },
      {
        originalModel: 'Rolex Datejust 41 Fluted',
        originalReference: 'Ref. 126334',
        collection: 'Datejust 41',
        tagline: 'Timeless sunburst dial framed by a crisp light-catching fluted bezel.',
        specs: {
          movement: 'Super Clone Calibre 3235 Instantaneous Date',
          caseMaterial: '904L Oystersteel with White-Gold-Tone Fluted Bezel',
          diameter: '41 mm × 11.7 mm',
          crystal: 'Sapphire Crystal with 2.5× Cyclops Date Window',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '70 Hours',
          bracelet: 'Jubilee 5-Link Bracelet with Concealed Easylink',
        },
      },
      {
        originalModel: 'Rolex Day-Date 40 "President"',
        originalReference: 'Ref. 228238',
        collection: 'Day-Date 40',
        tagline: 'Full day-of-week arc at 12 o’clock paired with the semi-circular President bracelet.',
        specs: {
          movement: 'Super Clone Calibre 3255 Automatic Day-Date',
          caseMaterial: '18k Gold PVD / 904L Steel Architecture',
          diameter: '40 mm × 12.0 mm',
          crystal: 'Sapphire Crystal with Cyclops Lens',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '70 Hours',
          bracelet: '3-Piece Semi-Circular President Bracelet with Crownclasp',
        },
      },
      {
        originalModel: 'Rolex Yacht-Master 40',
        originalReference: 'Ref. 126622',
        collection: 'Yacht-Master',
        tagline: 'Sandblasted raised-numeral bezel crafted for regatta timing.',
        specs: {
          movement: 'Super Clone Calibre 3235 Automatic',
          caseMaterial: '904L Oystersteel with Matte & Polished Relief Bezel',
          diameter: '40 mm × 11.6 mm',
          crystal: 'Sapphire Crystal with AR Cyclops',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '70 Hours',
          bracelet: 'Oyster 3-Link Steel with Easylink Extension',
        },
      },
    ],
  },
  'audemars-piguet': {
    origin: 'Le Brassus, Switzerland',
    founded: '1875',
    tagline: 'To Break the Rules, You Must First Master Them.',
    signatureCollection: 'Royal Oak · Royal Oak Offshore · Code 11.59',
    heritageNote:
      'Defined by Gérald Genta’s octagonal bezel, eight hexagonal recessed screws, hand-finished satin brushing, and Grande Tapisserie guilloché dials.',
    references: [
      {
        originalModel: 'Audemars Piguet Royal Oak "Jumbo" Extra-Thin',
        originalReference: 'Ref. 16202ST.OO.1240ST.01',
        collection: 'Royal Oak',
        tagline: 'Ultra-thin 39mm octagonal icon with Bleu Nuit Petite Tapisserie dial.',
        specs: {
          movement: 'Super Clone Calibre 7121 Extra-Thin Automatic',
          caseMaterial: '316L Brushed Steel with Mirror-Beveled Chamfers',
          diameter: '39 mm × 8.2 mm',
          crystal: 'Glareproofed Sapphire Crystal & Exhibition Caseback',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '52 Hours',
          bracelet: 'Integrated Tapered Royal Oak Steel Bracelet',
        },
      },
      {
        originalModel: 'Audemars Piguet Royal Oak Selfwinding 41',
        originalReference: 'Ref. 15500ST.OO.1220ST.01',
        collection: 'Royal Oak',
        tagline: 'Signature Grande Tapisserie dial with crisp luminous applied indices.',
        specs: {
          movement: 'Super Clone Calibre 4302 Free-Sprung Automatic',
          caseMaterial: 'Hand-Brushed Steel with Octagonal 8-Screw Bezel',
          diameter: '41 mm × 10.5 mm',
          crystal: 'Sapphire Front & Openworked Rotor Caseback',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '70 Hours',
          bracelet: 'Integrated Royal Oak Steel Bracelet with AP Folding Clasp',
        },
      },
      {
        originalModel: 'Audemars Piguet Royal Oak Offshore Chronograph',
        originalReference: 'Ref. 26420SO.OO.A002CA.01',
        collection: 'Royal Oak Offshore',
        tagline: 'Bold 43mm sport chronograph with Méga Tapisserie texture and ceramic pushers.',
        specs: {
          movement: 'Super Clone Calibre 4401 Flyback Chronograph',
          caseMaterial: 'Brushed Steel Case with Black Ceramic Bezel',
          diameter: '43 mm × 14.4 mm',
          crystal: 'Glareproofed Sapphire Front & Back',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '68 Hours',
          bracelet: 'Interchangeable Textured Vulcanized Rubber Strap',
        },
      },
      {
        originalModel: 'Audemars Piguet Royal Oak Double Balance Wheel Openworked',
        originalReference: 'Ref. 15407ST.OO.1220ST.01',
        collection: 'Royal Oak Openworked',
        tagline: 'Architectural skeletonized bridges exposing the beating balance assembly.',
        specs: {
          movement: 'Super Clone Calibre 3132 Skeletonized Automatic',
          caseMaterial: 'Brushed Stainless Steel with Polished Bevels',
          diameter: '41 mm × 10.2 mm',
          crystal: 'Double-Sided AR Sapphire Front & Caseback',
          waterResistance: '30m Splash Resistant',
          powerReserve: '45 Hours',
          bracelet: 'Integrated Royal Oak Steel Bracelet',
        },
      },
    ],
  },
  'patek-philippe': {
    origin: 'Geneva, Switzerland',
    founded: '1839',
    tagline: 'You Never Actually Own a Patek Philippe.',
    signatureCollection: 'Nautilus · Aquanaut · Cubitus · Calatrava',
    heritageNote:
      'Celebrated for rounded octagonal porthole cases, horizontally embossed dials, Geneva-striped bridges, and effortless dress-sport thinness.',
    references: [
      {
        originalModel: 'Patek Philippe Nautilus',
        originalReference: 'Ref. 5711/1A-010',
        collection: 'Nautilus',
        tagline: 'The definitive luxury steel sports watch with horizontally embossed dial.',
        specs: {
          movement: 'Super Clone Calibre 324 S C with 21k Gold-Tone Rotor',
          caseMaterial: '316L Steel Porthole Case with Vertical Satin Bezel',
          diameter: '40 mm × 8.5 mm',
          crystal: 'Sapphire Front & Exhibition Caseback',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '45 Hours',
          bracelet: 'Integrated Nautilus Bracelet with Fold-Over Clasp',
        },
      },
      {
        originalModel: 'Patek Philippe Nautilus Moonphase',
        originalReference: 'Ref. 5712/1A-001',
        collection: 'Nautilus',
        tagline: 'Asymmetric complication layout with moonphase, pointer date, and power reserve.',
        specs: {
          movement: 'Super Clone Calibre 240 PS IRM C LU Micro-Rotor',
          caseMaterial: 'Stainless Steel with Satin & Mirror Chamfers',
          diameter: '40 mm × 8.6 mm',
          crystal: 'Sapphire Front & Micro-Rotor Display Back',
          waterResistance: '30m Splash Resistant',
          powerReserve: '48 Hours',
          bracelet: 'Integrated Nautilus Steel Bracelet',
        },
      },
      {
        originalModel: 'Patek Philippe Aquanaut',
        originalReference: 'Ref. 5167A-001',
        collection: 'Aquanaut',
        tagline: 'Modern geosphere-embossed dial paired with ultra-supple Tropical composite strap.',
        specs: {
          movement: 'Super Clone Calibre 324 S C Automatic',
          caseMaterial: 'Rounded Octagonal Stainless Steel',
          diameter: '40.8 mm × 8.3 mm',
          crystal: 'Sapphire Front & Exhibition Back',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '45 Hours',
          bracelet: 'Tropical Composite Strap with Patented Deployant Clasp',
        },
      },
      {
        originalModel: 'Patek Philippe Cubitus',
        originalReference: 'Ref. 5821/1A-001',
        collection: 'Cubitus',
        tagline: 'Square-profiled sport elegance with sunray horizontal relief dial.',
        specs: {
          movement: 'Super Clone Calibre 26-330 S C Automatic',
          caseMaterial: 'Brushed & Polished Steel Square Porthole Case',
          diameter: '45 mm × 8.4 mm',
          crystal: 'Sapphire Front & Exhibition Back',
          waterResistance: '30m Splash Resistant',
          powerReserve: '45 Hours',
          bracelet: 'Integrated Tapered Steel Bracelet',
        },
      },
    ],
  },
  breitling: {
    origin: 'Grenchen, Switzerland',
    founded: '1884',
    tagline: 'Instruments for Professionals.',
    signatureCollection: 'Navitimer · Chronomat · Superocean',
    heritageNote:
      'Aviation chronographs and rugged dive instruments defined by circular slide-rule bezels, rider-tab cases, and bold legibility.',
    references: [
      {
        originalModel: 'Breitling Navitimer B01 Chronograph 43',
        originalReference: 'Ref. AB0138211B1A1',
        collection: 'Navitimer',
        tagline: 'The iconic pilot chronograph with circular aviation slide rule.',
        specs: {
          movement: 'Clone Calibre B01 Automatic Chronograph',
          caseMaterial: 'Polished 316L Stainless Steel with Fluted Slide-Rule Bezel',
          diameter: '43 mm × 13.6 mm',
          crystal: 'Cambered Sapphire Glareproofed Both Sides',
          waterResistance: '30m Splash Resistant',
          powerReserve: '60 Hours',
          bracelet: '7-Row Slanted Navitimer Steel Bracelet',
        },
      },
      {
        originalModel: 'Breitling Superocean Heritage B20',
        originalReference: 'Ref. AB2010121B1A1',
        collection: 'Superocean Heritage',
        tagline: '1950s dive minimalism paired with a glossy ceramic bezel and Milanese mesh.',
        specs: {
          movement: 'Automatic Calibre B20 (28,800 vph)',
          caseMaterial: '316L Stainless Steel with Ceramic Unidirectional Bezel',
          diameter: '42 mm × 14.3 mm',
          crystal: 'Cambered Sapphire with Dual AR Coating',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '65 Hours',
          bracelet: 'Ocean Classic Steel Mesh Bracelet',
        },
      },
      {
        originalModel: 'Breitling Chronomat B01 42',
        originalReference: 'Ref. AB0134101G1A1',
        collection: 'Chronomat',
        tagline: 'Signature four-rider-tab bezel and unmistakable Rouleaux tubular bracelet.',
        specs: {
          movement: 'Clone Calibre B01 Automatic Chronograph',
          caseMaterial: 'Brushed & Polished 316L Steel',
          diameter: '42 mm × 15.1 mm',
          crystal: 'Double-AR Sapphire Crystal',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '60 Hours',
          bracelet: 'Rouleaux Integrated Steel Bracelet',
        },
      },
    ],
  },
  omega: {
    origin: 'Bienne, Switzerland',
    founded: '1848',
    tagline: 'Precision Beyond Limits.',
    signatureCollection: 'Seamaster · Speedmaster · Constellation',
    heritageNote:
      'From lunar exploration to 300m ocean depths, Omega designs combine laser-engraved ceramic wave dials, coaxial escapements, and lyre-lug geometry.',
    references: [
      {
        originalModel: 'Omega Seamaster Diver 300M Co-Axial',
        originalReference: 'Ref. 210.30.42.20.03.001',
        collection: 'Seamaster',
        tagline: 'Laser-engraved ceramic wave dial with skeletonized hands and helium escape valve.',
        specs: {
          movement: 'Super Clone Calibre 8800 Co-Axial Automatic',
          caseMaterial: '316L Stainless Steel with Enamel-Filled Ceramic Bezel',
          diameter: '42 mm × 13.6 mm',
          crystal: 'Domed AR Sapphire Front & Wave-Edged Display Back',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '55 Hours',
          bracelet: '5-Link Seamaster Steel Bracelet with Micro-Adjust Clasp',
        },
      },
      {
        originalModel: 'Omega Speedmaster Moonwatch Professional',
        originalReference: 'Ref. 310.30.42.50.01.001',
        collection: 'Speedmaster',
        tagline: 'Step dial chronograph with anodized Dot-Over-90 tachymeter bezel.',
        specs: {
          movement: 'Clone Calibre 3861 Manual-Wind Chronograph',
          caseMaterial: 'Asymmetric Twisted-Lug Stainless Steel',
          diameter: '42 mm × 13.2 mm',
          crystal: 'Box-Form Sapphire Crystal',
          waterResistance: '30m Splash Resistant',
          powerReserve: '50 Hours',
          bracelet: '5-Arched-Link Tapered Steel Bracelet',
        },
      },
      {
        originalModel: 'Omega Seamaster Aqua Terra 150M',
        originalReference: 'Ref. 220.10.41.21.03.001',
        collection: 'Aqua Terra',
        tagline: 'Teak-deck horizontal dial lines crafted for effortless versatility.',
        specs: {
          movement: 'Super Clone Calibre 8900 Automatic',
          caseMaterial: 'Polished & Brushed 316L Steel',
          diameter: '41 mm × 13.2 mm',
          crystal: 'Domed Scratch-Resistant Sapphire Front & Back',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '60 Hours',
          bracelet: '3-Link Polished Center Steel Bracelet',
        },
      },
    ],
  },
  iwc: {
    origin: 'Schaffhausen, Switzerland',
    founded: '1868',
    tagline: 'Probus Scafusia — Solid Craftsmanship from Schaffhausen.',
    signatureCollection: 'Portugieser · Pilot’s Watch · Ingenieur',
    heritageNote:
      'Architectural German-Swiss engineering blending oversized cockpit legibility, balanced bicompax dials, and razor-sharp case finishing.',
    references: [
      {
        originalModel: 'IWC Portugieser Chronograph',
        originalReference: 'Ref. IW371605',
        collection: 'Portugieser',
        tagline: 'Applied Arabic numerals, feuille hands, and recessed vertical subdials.',
        specs: {
          movement: 'Super Clone Calibre 69355 Column-Wheel Chronograph',
          caseMaterial: 'Brushed & Mirror-Beveled 316L Steel',
          diameter: '41 mm × 13.0 mm',
          crystal: 'Convex Sapphire AR Both Sides',
          waterResistance: '30m Splash Resistant',
          powerReserve: '46 Hours',
          bracelet: 'Alligator-Grain Leather Strap with Folding Clasp',
        },
      },
      {
        originalModel: 'IWC Pilot’s Watch Mark XX',
        originalReference: 'Ref. IW328203',
        collection: 'Pilot’s Watch',
        tagline: 'High-contrast instrument dial with luminous 12 o’clock orientation triangle.',
        specs: {
          movement: 'Automatic Calibre 32111 (28,800 vph)',
          caseMaterial: 'Satin-Finished 316L Stainless Steel',
          diameter: '40 mm × 10.8 mm',
          crystal: 'Convex AR Sapphire Secured Against Pressure Drop',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '56 Hours',
          bracelet: 'EasX-CHANGE Fine-Adjust Steel Bracelet',
        },
      },
      {
        originalModel: 'IWC Ingenieur Automatic 40',
        originalReference: 'Ref. IW328903',
        collection: 'Ingenieur',
        tagline: 'Grid-patterned dial and 5-screw bezel reviving Gérald Genta’s 1976 icon.',
        specs: {
          movement: 'Automatic Calibre 32111',
          caseMaterial: 'Satin-Brushed Steel with Integrated H-Links',
          diameter: '40 mm × 10.7 mm',
          crystal: 'Flat Sapphire Crystal AR Both Sides',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '56 Hours',
          bracelet: 'Integrated Steel Bracelet with Butterfly Clasp',
        },
      },
    ],
  },
  cartier: {
    origin: 'Paris, France',
    founded: '1847',
    tagline: 'The Art of Being Unique.',
    signatureCollection: 'Santos · Tank · Ballon Bleu · Panthère',
    heritageNote:
      'Parisian shaped-watch mastery featuring blued-steel sword hands, railway minute tracks, Roman numerals, and synthetic spinel cabochon crowns.',
    references: [
      {
        originalModel: 'Cartier Santos de Cartier Large',
        originalReference: 'Ref. WSSA0018',
        collection: 'Santos de Cartier',
        tagline: 'Square exposed-screw bezel seamlessly flowing into the curved SmartLink bracelet.',
        specs: {
          movement: 'Clone Calibre 1847 MC Automatic',
          caseMaterial: '316L Brushed Steel with Mirror Square Bezel',
          diameter: '39.8 mm × 9.3 mm',
          crystal: 'Curved Scratch-Resistant Sapphire Crystal',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '42 Hours',
          bracelet: 'QuickSwitch Steel Bracelet with Visible Screws',
        },
      },
      {
        originalModel: 'Cartier Tank Must Large',
        originalReference: 'Ref. WSTA0041',
        collection: 'Tank',
        tagline: 'Pure Art Deco rectangular brancards with beaded blue cabochon crown.',
        specs: {
          movement: 'Swiss High-Autonomy Quartz / Mechanical Option',
          caseMaterial: 'High-Polished 316L Stainless Steel',
          diameter: '33.7 mm × 25.5 mm × 6.6 mm',
          crystal: 'Scratch-Resistant Sapphire Crystal',
          waterResistance: '30m Splash Resistant',
          powerReserve: 'High-Autonomy',
          bracelet: 'Grained Calfskin Leather Strap with Ardillon Buckle',
        },
      },
      {
        originalModel: 'Cartier Ballon Bleu de Cartier 42',
        originalReference: 'Ref. WSBB0049',
        collection: 'Ballon Bleu',
        tagline: 'Pebble-smooth circular case protecting a floating sapphire cabochon crown.',
        specs: {
          movement: 'Clone Calibre 1847 MC Automatic',
          caseMaterial: 'Polished 316L Steel with Fluted Crown Guard',
          diameter: '42 mm × 13.0 mm',
          crystal: 'Domed Sapphire Crystal',
          waterResistance: '30m Splash Resistant',
          powerReserve: '42 Hours',
          bracelet: 'Polished & Brushed 3-Link Steel Bracelet',
        },
      },
    ],
  },
  hublot: {
    origin: 'Nyon, Switzerland',
    founded: '1980',
    tagline: 'The Art of Fusion.',
    signatureCollection: 'Big Bang · Classic Fusion · Spirit of Big Bang',
    heritageNote:
      'Avant-garde fusion of ceramic, titanium, sapphire, and natural rubber secured by signature H-shaped bezel screws.',
    references: [
      {
        originalModel: 'Hublot Big Bang Unico Titanium Ceramic',
        originalReference: 'Ref. 441.NM.1171.RX',
        collection: 'Big Bang',
        tagline: 'Openworked mechanical chronograph dial with 6 H-shaped titanium bezel screws.',
        specs: {
          movement: 'Clone HUB1280 Unico Flyback Chronograph',
          caseMaterial: 'Satin Titanium Case with Microblasted Black Ceramic Bezel',
          diameter: '42 mm × 14.5 mm',
          crystal: 'Sapphire with Anti-Reflective Treatment',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '60 Hours',
          bracelet: 'Lined Structured Black Rubber Strap with One-Click',
        },
      },
      {
        originalModel: 'Hublot Classic Fusion Titanium 42',
        originalReference: 'Ref. 542.NX.1171.LR',
        collection: 'Classic Fusion',
        tagline: 'Refined slimline porthole silhouette with sunray dial and minimalist baton indices.',
        specs: {
          movement: 'Clone HUB1110 Self-Winding Automatic',
          caseMaterial: 'Satin-Finished & Polished Titanium-Tone Steel',
          diameter: '42 mm × 10.0 mm',
          crystal: 'AR Sapphire Front & Exhibition Back',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '42 Hours',
          bracelet: 'Alligator-Lined Rubber Strap with Deployant Clasp',
        },
      },
    ],
  },
  'jaeger-lecoultre': {
    origin: 'Le Sentier, Switzerland',
    founded: '1833',
    tagline: 'The Watchmaker’s Watchmaker.',
    signatureCollection: 'Master Ultra Thin · Reverso · Polaris',
    heritageNote:
      'Revered in the Vallée de Joux for ultra-thin moonphase dress watches, swiveling Art Deco Reverso cases, and finely decorated calibers.',
    references: [
      {
        originalModel: 'Jaeger-LeCoultre Master Ultra Thin Moon',
        originalReference: 'Ref. Q1368430',
        collection: 'Master Ultra Thin',
        tagline: 'Poetic moonphase and pointer date framed by razor-thin dauphine hands.',
        specs: {
          movement: 'Super Clone Calibre 925 Automatic Moonphase',
          caseMaterial: 'Mirror-Polished 316L Stainless Steel',
          diameter: '39 mm × 9.3 mm',
          crystal: 'Convex Sapphire Front & Exhibition Back',
          waterResistance: '30m Splash Resistant',
          powerReserve: '50 Hours',
          bracelet: 'Alligator-Grain Leather Strap with Folding Clasp',
        },
      },
      {
        originalModel: 'Jaeger-LeCoultre Reverso Classic Duoface',
        originalReference: 'Ref. Q3848422',
        collection: 'Reverso',
        tagline: 'Iconic reversible rectangular Art Deco case with dual time-zone dials.',
        specs: {
          movement: 'Manual-Wind Twin-Dial Calibre 854A/2',
          caseMaterial: 'Polished Stainless Steel Swiveling Carriage',
          diameter: '47 mm × 28.3 mm × 10.3 mm',
          crystal: 'Sapphire Crystal Front & Reverse',
          waterResistance: '30m Splash Resistant',
          powerReserve: '42 Hours',
          bracelet: 'Fagliano-Style Calfskin Leather Strap',
        },
      },
    ],
  },
  panerai: {
    origin: 'Florence, Italy / Neuchâtel, Switzerland',
    founded: '1860',
    tagline: 'Laboratorio di Idee.',
    signatureCollection: 'Luminor · Submersible · Radiomir',
    heritageNote:
      'Italian naval heritage recognized instantly by the lever-actuated crown-protecting bridge and luminous sandwich dials.',
    references: [
      {
        originalModel: 'Panerai Luminor Marina 44',
        originalReference: 'Ref. PAM01312',
        collection: 'Luminor',
        tagline: 'Signature cushion case, locking crown guard, and Super-LumiNova sandwich dial.',
        specs: {
          movement: 'Super Clone P.9010 Automatic (Twin-Barrel Style)',
          caseMaterial: 'AISI 316L Brushed Steel with Polished Bezel',
          diameter: '44 mm × 15.6 mm',
          crystal: 'Corundum Sapphire Crystal with AR Coating',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '60 Hours',
          bracelet: 'Stitched Calfskin Leather / Rubber Dive Strap',
        },
      },
      {
        originalModel: 'Panerai Submersible Carbotech',
        originalReference: 'Ref. PAM01616',
        collection: 'Submersible',
        tagline: 'Matte marbled carbon-composite diver with bold luminous dot markers.',
        specs: {
          movement: 'Super Clone P.9010 Automatic',
          caseMaterial: 'Forged Carbotech Composite with Unidirectional Bezel',
          diameter: '47 mm × 16.0 mm',
          crystal: 'Thick Sapphire Crystal',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '60 Hours',
          bracelet: 'Accordion Black Rubber Dive Strap',
        },
      },
    ],
  },
  'vacheron-constantin': {
    origin: 'Geneva, Switzerland',
    founded: '1755',
    tagline: 'One of Not Many.',
    signatureCollection: 'Overseas · Patrimony · Historiques',
    heritageNote:
      'The world’s oldest continuously operating watchmaker, signified by the Maltese Cross bezel and Geneva Seal finishing.',
    references: [
      {
        originalModel: 'Vacheron Constantin Overseas Self-Winding',
        originalReference: 'Ref. 4500V/110A-B128',
        collection: 'Overseas',
        tagline: 'Six-sided Maltese Cross bezel with luminous deep lacquered sunburst dial.',
        specs: {
          movement: 'Super Clone Calibre 5100 with Compass-Rose Rotor',
          caseMaterial: 'Brushed & Polished 316L Steel',
          diameter: '41 mm × 11.0 mm',
          crystal: 'Sapphire Front & Exhibition Caseback',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '56 Hours',
          bracelet: 'Quick-Interchange Maltese-Link Steel Bracelet',
        },
      },
      {
        originalModel: 'Vacheron Constantin Patrimony Self-Winding',
        originalReference: 'Ref. 85180/000R-9248',
        collection: 'Patrimony',
        tagline: 'Pure dress horology with cambered dial, pearl minute track, and baton hands.',
        specs: {
          movement: 'Clone Calibre 2450 Q6 Automatic',
          caseMaterial: 'Ultra-Slim Polished Steel / Gold-Tone Case',
          diameter: '40 mm × 8.5 mm',
          crystal: 'Sapphire Front & Display Back',
          waterResistance: '30m Splash Resistant',
          powerReserve: '40 Hours',
          bracelet: 'Hand-Stitched Alligator-Grain Leather Strap',
        },
      },
    ],
  },
  'richard-mille': {
    origin: 'Les Breuleux, Switzerland',
    founded: '2001',
    tagline: 'A Racing Machine on the Wrist.',
    signatureCollection: 'RM 011 · RM 035 · RM 055 · RM 67-02',
    heritageNote:
      'Ergonomic tonneau-shaped architecture engineered with NTPT carbon, ceramic, titanium spline screws, and skeletonized micro-mechanics.',
    references: [
      {
        originalModel: 'Richard Mille RM 055 Bubba Watson',
        originalReference: 'Ref. RM 055 ATZ',
        collection: 'RM 055',
        tagline: 'Ultra-lightweight white ceramic tonneau case framing an architectural skeleton movement.',
        specs: {
          movement: 'Clone RMUL2 Skeletonized Mechanical Movement',
          caseMaterial: 'ATZ White Ceramic / NTPT Carbon Tripartite Tonneau',
          diameter: '49.9 mm × 42.7 mm × 13.0 mm',
          crystal: 'Curved Dual-AR Sapphire Front & Back',
          waterResistance: '30m Splash Resistant',
          powerReserve: '50 Hours',
          bracelet: 'Vented Sport Fluoroelastomer Strap',
        },
      },
      {
        originalModel: 'Richard Mille RM 35-02 Rafael Nadal',
        originalReference: 'Ref. RM 35-02 FQ',
        collection: 'RM 035',
        tagline: 'Marbled Quartz TPT & Carbon TPT case engineered for extreme shock aesthetics.',
        specs: {
          movement: 'Clone RMAL1 Skeleton Automatic with Variable-Geometry Rotor',
          caseMaterial: 'Layered NTPT Carbon / Quartz TPT Composite',
          diameter: '49.9 mm × 44.5 mm × 13.1 mm',
          crystal: 'Curved Sapphire Front & Exhibition Back',
          waterResistance: '30m Splash Resistant',
          powerReserve: '50 Hours',
          bracelet: 'Velcro / Vented Rubber Performance Strap',
        },
      },
    ],
  },
  longines: {
    origin: 'Saint-Imier, Switzerland',
    founded: '1832',
    tagline: 'Elegance Is an Attitude.',
    signatureCollection: 'Master Collection · HydroConquest · Spirit Zulu Time',
    heritageNote:
      'Nearly two centuries of winged-hourglass refinement combining barleycorn guilloché dress dials with crisp modern dive watches.',
    references: [
      {
        originalModel: 'Longines Master Collection Moonphase',
        originalReference: 'Ref. L2.909.4.78.3',
        collection: 'Master Collection',
        tagline: 'Silver barleycorn dial with blued-steel hands and 6 o’clock moonphase ring.',
        specs: {
          movement: 'Clone Calibre L899 Automatic Moonphase',
          caseMaterial: 'Polished 316L Stainless Steel',
          diameter: '40 mm × 11.1 mm',
          crystal: 'Scratch-Resistant Sapphire Front & Back',
          waterResistance: '30m Splash Resistant',
          powerReserve: '60 Hours',
          bracelet: 'Brown Alligator-Grain Leather Strap with Folding Clasp',
        },
      },
      {
        originalModel: 'Longines HydroConquest Ceramic',
        originalReference: 'Ref. L3.781.4.56.6',
        collection: 'HydroConquest',
        tagline: 'Clean ceramic diver bezel paired with oversized luminous Arabic numerals.',
        specs: {
          movement: 'Automatic Calibre L888',
          caseMaterial: '316L Steel with Ceramic Unidirectional Bezel',
          diameter: '41 mm × 11.9 mm',
          crystal: 'AR Sapphire Crystal',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '64 Hours',
          bracelet: '3-Link Steel Bracelet with Diver Extension',
        },
      },
    ],
  },
  blancpain: {
    origin: 'Le Brassus, Switzerland',
    founded: '1735',
    tagline: 'Innovation Is Our Tradition.',
    signatureCollection: 'Fifty Fathoms · Villeret',
    heritageNote:
      'Creator of the original 1953 Fifty Fathoms modern dive watch with domed sapphire bezel insert and refined Villeret dress complications.',
    references: [
      {
        originalModel: 'Blancpain Fifty Fathoms Automatique',
        originalReference: 'Ref. 5015-1130-52A',
        collection: 'Fifty Fathoms',
        tagline: 'Signature luminous domed sapphire bezel insert and engraved case-side emblem.',
        specs: {
          movement: 'Clone Calibre 1315 Automatic',
          caseMaterial: 'Polished 316L Steel with Domed Sapphire Bezel',
          diameter: '45 mm × 15.4 mm',
          crystal: 'Domed AR Sapphire Crystal',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '60 Hours',
          bracelet: 'Sail-Canvas Dive Strap with Pin or Folding Clasp',
        },
      },
      {
        originalModel: 'Blancpain Villeret Quantième Complet',
        originalReference: 'Ref. 6654-1127-55B',
        collection: 'Villeret',
        tagline: 'Double-stepped bezel with serpentine date hand and smiling moonphase disc.',
        specs: {
          movement: 'Clone Calibre 6654 Complete Calendar Automatic',
          caseMaterial: 'Double-Stepped Polished Steel',
          diameter: '40 mm × 10.9 mm',
          crystal: 'Sapphire Front & Guilloché Rotor Display Back',
          waterResistance: '30m Splash Resistant',
          powerReserve: '56 Hours',
          bracelet: 'Alligator-Grain Leather Strap',
        },
      },
    ],
  },
  chopard: {
    origin: 'Geneva, Switzerland',
    founded: '1860',
    tagline: 'The Artisan of Emotions.',
    signatureCollection: 'Alpine Eagle · Mille Miglia · Happy Sport',
    heritageNote:
      'Distinguished by textured iris dials, motorsport chronographs, and free-spinning dancing diamonds.',
    references: [
      {
        originalModel: 'Chopard Alpine Eagle 41',
        originalReference: 'Ref. 298600-3001',
        collection: 'Alpine Eagle',
        tagline: 'Vortex-textured eagle-iris dial framed by an 8-indexed-screw bezel.',
        specs: {
          movement: 'Clone Calibre 01.01-C Automatic',
          caseMaterial: 'Lucent-Style Brushed & Mirror-Chamfered Steel',
          diameter: '41 mm × 9.7 mm',
          crystal: 'Glareproofed Sapphire Front & Back',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '56 Hours',
          bracelet: 'Integrated Alpine Eagle Tapered Steel Bracelet',
        },
      },
      {
        originalModel: 'Chopard Happy Sport 36',
        originalReference: 'Ref. 278582-3001',
        collection: 'Happy Sport',
        tagline: 'Playful floating crystals gliding freely between two sapphire plates.',
        specs: {
          movement: 'Automatic Mechanical Movement',
          caseMaterial: 'Polished 316L Stainless Steel',
          diameter: '36 mm × 12.1 mm',
          crystal: 'Double Sapphire Chamber',
          waterResistance: '30m Splash Resistant',
          powerReserve: '42 Hours',
          bracelet: 'Glossy Leather / Steel Bracelet',
        },
      },
    ],
  },
  'roger-dubuis': {
    origin: 'Geneva, Switzerland',
    founded: '1995',
    tagline: 'Hyper Horology.',
    signatureCollection: 'Excalibur · Knights of the Round Table',
    heritageNote:
      'Dramatic triple-lug cases, fluted bezels, and signature Astral Skeleton star-shaped bridges.',
    references: [
      {
        originalModel: 'Roger Dubuis Excalibur Monobalancier',
        originalReference: 'Ref. RDDBEX0954',
        collection: 'Excalibur',
        tagline: 'Architectural openworked star bridge with notched bezel and triple lugs.',
        specs: {
          movement: 'Clone RD720SQ Skeleton Automatic',
          caseMaterial: 'Brushed Steel / Titanium-Tone Notched Case',
          diameter: '42 mm × 12.6 mm',
          crystal: 'AR Sapphire Front & Exhibition Back',
          waterResistance: '30m Splash Resistant',
          powerReserve: '50 Hours',
          bracelet: 'Quick-Release Calfskin & Rubber Inlay Strap',
        },
      },
    ],
  },
  'tag-heuer': {
    origin: 'La Chaux-de-Fonds, Switzerland',
    founded: '1860',
    tagline: 'Don’t Crack Under Pressure.',
    signatureCollection: 'Carrera · Monaco · Aquaracer',
    heritageNote:
      'Racing heritage icons from the square-cased Monaco to the razor-lugged Carrera chronograph.',
    references: [
      {
        originalModel: 'TAG Heuer Carrera Chronograph Glassbox',
        originalReference: 'Ref. CBS2210.FC6534',
        collection: 'Carrera',
        tagline: 'Domed flange-curving sapphire crystal over a crisp reverse-panda racing dial.',
        specs: {
          movement: 'Clone Calibre TH20-00 Automatic Chronograph',
          caseMaterial: 'Polished & Brushed 316L Steel',
          diameter: '39 mm × 13.8 mm',
          crystal: 'Domed Glassbox Sapphire Crystal',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '60 Hours',
          bracelet: 'Perforated Racing Calfskin Strap',
        },
      },
      {
        originalModel: 'TAG Heuer Monaco Calibre 11',
        originalReference: 'Ref. CAW211P.FC6356',
        collection: 'Monaco',
        tagline: 'The unmistakable square racing chronograph with left-side crown.',
        specs: {
          movement: 'Automatic Chronograph Movement',
          caseMaterial: 'Square Brushed & Polished Steel',
          diameter: '39 mm × 14.3 mm',
          crystal: 'Beveled Square Sapphire Crystal',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '42 Hours',
          bracelet: 'Perforated Leather Strap with Folding Clasp',
        },
      },
    ],
  },
  tudor: {
    origin: 'Geneva, Switzerland',
    founded: '1926',
    tagline: 'Born to Dare.',
    signatureCollection: 'Black Bay · Pelagos · Black Bay Chrono',
    heritageNote:
      'Vintage dive warmth with snowflake hands, gilt minute tracks, and matte anodized aluminum or ceramic bezels.',
    references: [
      {
        originalModel: 'Tudor Black Bay Fifty-Eight',
        originalReference: 'Ref. M79030N-0001',
        collection: 'Black Bay 58',
        tagline: 'Compact 39mm vintage diver with gilt indices, red triangle bezel, and snowflake hands.',
        specs: {
          movement: 'Clone Calibre MT5402 Automatic',
          caseMaterial: '316L Brushed Steel with Polished Bevels',
          diameter: '39 mm × 11.9 mm',
          crystal: 'Domed Sapphire Crystal',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '60 Hours',
          bracelet: 'Riveted 3-Link Steel Bracelet',
        },
      },
      {
        originalModel: 'Tudor Pelagos 39 Titanium',
        originalReference: 'Ref. M25407N-0001',
        collection: 'Pelagos',
        tagline: 'Featherweight satin-brushed diver with sunray ceramic bezel and crisp white lume.',
        specs: {
          movement: 'Clone Calibre MT5400 Automatic',
          caseMaterial: 'Grade 2 Titanium-Finish Brushed Case',
          diameter: '39 mm × 11.8 mm',
          crystal: 'Flat AR Sapphire Crystal',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '60 Hours',
          bracelet: 'Brushed Titanium-Finish Bracelet with T-Fit Clasp',
        },
      },
    ],
  },
  piaget: {
    origin: 'La Côte-aux-Fées, Switzerland',
    founded: '1874',
    tagline: 'Always Do Better Than Necessary.',
    signatureCollection: 'Polo S · Altiplano',
    heritageNote:
      'Masters of ultra-thin dress watches and cushion-inside-round sport elegance.',
    references: [
      {
        originalModel: 'Piaget Polo Date',
        originalReference: 'Ref. G0A41002',
        collection: 'Polo',
        tagline: 'Cushion-shaped horizontal guilloché dial nested inside a round satin bezel.',
        specs: {
          movement: 'Clone Calibre 1110P Automatic',
          caseMaterial: 'Brushed & Mirror-Polished 316L Steel',
          diameter: '42 mm × 9.4 mm',
          crystal: 'Sapphire Front & Display Caseback',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '50 Hours',
          bracelet: 'Integrated H-Link Steel Bracelet',
        },
      },
    ],
  },
  'glashutte-original': {
    origin: 'Glashütte, Germany',
    founded: '1845',
    tagline: 'Proud to Be the Original.',
    signatureCollection: 'PanoMaticLunar · SeaQ',
    heritageNote:
      'Saxon watchmaking distinguished by golden-ratio asymmetric dials, Panorama Date windows, and duplex swan-neck regulators.',
    references: [
      {
        originalModel: 'Glashütte Original PanoMaticLunar',
        originalReference: 'Ref. 1-90-02-42-32-61',
        collection: 'Pano',
        tagline: 'Golden-ratio off-center time display balanced by Panorama Date and moonphase.',
        specs: {
          movement: 'Clone Calibre 90-02 Off-Center Rotor Automatic',
          caseMaterial: 'Brushed & Polished 316L Steel',
          diameter: '40 mm × 12.7 mm',
          crystal: 'AR Sapphire Front & Exhibition Back',
          waterResistance: '30m Splash Resistant',
          powerReserve: '42 Hours',
          bracelet: 'Alligator-Grain Leather Strap with Folding Clasp',
        },
      },
    ],
  },
  breguet: {
    origin: 'L’Abbaye, Switzerland',
    founded: '1775',
    tagline: 'In Every Woman Is a Queen; In Every Watch, a Legacy.',
    signatureCollection: 'Classique · Tradition · Marine',
    heritageNote:
      'Coin-edge fluted casebands, hand-turned engine-turned guilloché patterns, and unmistakable open-tipped Breguet pomme hands.',
    references: [
      {
        originalModel: 'Breguet Classique 7147',
        originalReference: 'Ref. 7147BB/29/9WU',
        collection: 'Classique',
        tagline: 'Coin-edge caseband, Breguet numerals, and blued open-tipped pomme hands.',
        specs: {
          movement: 'Clone Calibre 502.3SD Ultra-Thin Automatic',
          caseMaterial: 'Fluted Coin-Edge Polished Steel / Gold-Tone Case',
          diameter: '40 mm × 7.5 mm',
          crystal: 'Sapphire Front & Exhibition Caseback',
          waterResistance: '30m Splash Resistant',
          powerReserve: '45 Hours',
          bracelet: 'Hand-Stitched Leather Strap with Pin Buckle',
        },
      },
    ],
  },
  'ulysse-nardin': {
    origin: 'Le Locle, Switzerland',
    founded: '1846',
    tagline: 'The Watchmaker of the Oceans.',
    signatureCollection: 'Freak · Marine Torpilleur · Diver',
    heritageNote:
      'Maritime chronometer precision fused with avant-garde carousel and skeletonized designs.',
    references: [
      {
        originalModel: 'Ulysse Nardin Marine Torpilleur',
        originalReference: 'Ref. 1183-310/40',
        collection: 'Marine',
        tagline: 'Deck-chronometer power reserve at 12 and oversized small seconds at 6 o’clock.',
        specs: {
          movement: 'Clone Calibre UN-118 Automatic',
          caseMaterial: 'Fluted-Bezel 316L Stainless Steel',
          diameter: '42 mm × 11.1 mm',
          crystal: 'AR Sapphire Front & Exhibition Back',
          waterResistance: '50m Daily Waterproof',
          powerReserve: '56 Hours',
          bracelet: 'Stitched Leather / Rubber Anchor-Link Strap',
        },
      },
    ],
  },
};

const FALLBACK_PROFILE: BrandProfile = {
  origin: 'Switzerland',
  founded: 'Heritage',
  tagline: 'Precision 1:1 Haute Horlogerie.',
  signatureCollection: 'Signature Collection',
  heritageNote:
    'Built to 1:1 external dimensions with sapphire crystal, high-grade 316L/904L steel finishing, and pre-dispatch QC verification.',
  references: [
    {
      originalModel: 'Swiss Heritage Automatic',
      originalReference: 'Ref. Heritage Edition',
      collection: 'Classic Collection',
      tagline: 'Precision mechanical timepiece finished to 1:1 collector standards.',
      specs: {
        movement: 'Super Clone Automatic Mechanical (28,800 vph)',
        caseMaterial: '316L / 904L Stainless Steel',
        diameter: '40 mm',
        crystal: 'Scratch-Resistant Sapphire Crystal',
        waterResistance: '50m Daily Waterproof',
        powerReserve: '48 Hours',
        bracelet: 'Solid Steel Bracelet / Leather Strap',
      },
    },
  ],
};

function hashIndex(input: string, mod: number): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash % mod;
}

export function getEnrichedBrands(): BrandInfo[] {
  return (brandsRaw as BrandRaw[]).map((b) => {
    const profile = BRAND_PROFILES[b.slug] || FALLBACK_PROFILE;
    return {
      ...b,
      origin: profile.origin,
      founded: profile.founded,
      tagline: profile.tagline,
      signatureCollection: profile.signatureCollection,
    };
  });
}

export function enrichProduct(raw: RawProduct): EnrichedProduct {
  const profile = BRAND_PROFILES[raw.brandSlug] || FALLBACK_PROFILE;
  const override = MODEL_OVERRIDES[raw.sku] || MODEL_OVERRIDES[raw.name];

  // Match keyword hints in product name/slug if available; otherwise deterministic mapping across brand icons
  const lower = `${raw.name} ${raw.slug}`.toLowerCase();
  const matched =
    profile.references.find(
      (r) =>
        lower.includes(r.collection.toLowerCase()) ||
        lower.includes(r.originalReference.toLowerCase().replace('ref. ', ''))
    ) || profile.references[hashIndex(raw.sku || String(raw.id), profile.references.length)];

  const originalModel = override?.originalModel || matched.originalModel;
  const originalReference = override?.originalReference || matched.originalReference;
  const collection = override?.collection || matched.collection;
  const tagline = override?.tagline || matched.tagline;
  const specs: WatchSpecs = {
    ...matched.specs,
    ...(override?.specs || {}),
  };

  const description =
    override?.description ||
    `Inspired by the iconic ${originalModel} (${originalReference}), catalog piece ${raw.sku} delivers 1:1 Super Clone proportions, crisp dial typography, and tactile case finishing. ${profile.heritageNote} Every timepiece undergoes full macro Quality Control (QC) photo & timegrapher approval prior to insured worldwide dispatch.`;

  return {
    ...raw,
    originalModel,
    originalReference,
    collection,
    tagline,
    description,
    heritageNote: profile.heritageNote,
    specs,
  };
}
