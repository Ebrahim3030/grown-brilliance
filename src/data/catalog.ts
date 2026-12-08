export type ShapeId = 'RD' | 'CU' | 'EL_CU' | 'AS' | 'EM' | 'PS' | 'RT' | 'MQ' | 'OV';
export type MetalId = 'white-gold' | 'yellow-gold' | 'rose-gold' | 'platinum';
export type GemstoneId = 'diamond' | 'sapphire' | 'ruby' | 'emerald';
export type BandCategory = 'classic' | 'pave' | 'sculpted';

export interface ShankOption {
  id: string;
  code: string;
  name: string;
  description: string;
  category: BandCategory;
  tagLabel: string;
  modelUrl: string;
  iconUrl: string;
  svgIcon: string;
  priceDelta: number;
  hasPave: boolean;
}

export interface ShapeOption {
  id: ShapeId;
  fileCode: string;
  name: string;
  shortLabel: string;
  iconUrl: string;
  elongated?: boolean;
  priceMultiplier: number;
}

export interface CaratOption {
  value: number;
  label: string;
  diameterMm: string;
  proportionLabel: string;
  scaleFactor: number;
  baseStonePrice: number;
}

export interface SettingOption {
  id: string;
  folder: string;
  name: string;
  shortLabel: string;
  supportedShapes: ShapeId[];
  priceDelta: number;
  svgIcon: string;
}

export interface MetalOption {
  id: MetalId;
  name: string;
  shortName: string;
  subtitle: string;
  swatchUrl: string;
  materialUrl: string;
  priceDelta: number;
  isCoolPlatinum?: boolean;
}

export interface GemstoneOption {
  id: GemstoneId;
  name: string;
  shortName: string;
  subtitle: string;
  swatchUrl: string;
  materialUrl: string;
  priceFactor: number;
}

export interface RingSizeOption {
  label: string;
  us: string;
  eu: number;
}

export interface ConfigSelection {
  shankId: string;
  settingId: string;
  shapeId: ShapeId;
  carat: number;
  metalId: MetalId;
  gemstoneId: GemstoneId;
}

export interface CuratedPreset {
  id: string;
  name: string;
  tagline: string;
  selection: ConfigSelection;
}

export interface PriceBreakdown {
  shankPrice: number;
  settingPrice: number;
  stonePrice: number;
  metalPrice: number;
  total: number;
  formatted: string;
}

const BAND_SVGS = {
  court: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.25"><rect x="6" y="8" width="76" height="12" rx="6"/><path d="M12 11.5C28 10 60 10 76 11.5" opacity="0.45"/><circle cx="44" cy="14" r="2.6" stroke-dasharray="1.5 1.5"/></svg>`,
  dome: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M8 14C8 8.5 14 7 44 7C74 7 80 8.5 80 14C80 19.5 74 21 44 21C14 21 8 19.5 8 14Z"/><path d="M14 13C30 10.5 58 10.5 74 13" opacity="0.45"/></svg>`,
  flat: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.25"><rect x="7" y="8" width="74" height="12" rx="2"/><line x1="7" y1="11" x2="81" y2="11" opacity="0.4"/><line x1="7" y1="17" x2="81" y2="17" opacity="0.4"/></svg>`,
  knife: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.25"><polygon points="6,14 14,8 74,8 82,14 74,20 14,20"/><line x1="6" y1="14" x2="82" y2="14" opacity="0.65"/></svg>`,
  cathedral: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M6 16C18 16 28 13 38 9H50C60 13 70 16 82 16V20C70 20 58 18 44 18C30 18 18 20 6 20Z"/><circle cx="44" cy="10" r="2.2" fill="white"/></svg>`,
  sculpted: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M8 12C22 8 34 11 44 11C54 11 66 8 80 12V17C66 20 54 17 44 17C34 17 22 20 8 17Z"/><path d="M16 14C30 13 58 13 72 14" opacity="0.45"/></svg>`,
  halfPave: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="9" width="76" height="10" rx="5"/><circle cx="24" cy="14" r="1.8" fill="white"/><circle cx="30" cy="14" r="1.8" fill="white"/><circle cx="36" cy="14" r="1.8" fill="white"/><circle cx="52" cy="14" r="1.8" fill="white"/><circle cx="58" cy="14" r="1.8" fill="white"/><circle cx="64" cy="14" r="1.8" fill="white"/></svg>`,
  microPave: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="9.5" width="76" height="9" rx="4.5"/><circle cx="15" cy="14" r="1.4" fill="white"/><circle cx="21" cy="14" r="1.4" fill="white"/><circle cx="27" cy="14" r="1.4" fill="white"/><circle cx="33" cy="14" r="1.4" fill="white"/><circle cx="39" cy="14" r="1.4" fill="white"/><circle cx="49" cy="14" r="1.4" fill="white"/><circle cx="55" cy="14" r="1.4" fill="white"/><circle cx="61" cy="14" r="1.4" fill="white"/><circle cx="67" cy="14" r="1.4" fill="white"/><circle cx="73" cy="14" r="1.4" fill="white"/></svg>`,
  scalloped: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M7 12Q13 8 19 12Q25 8 31 12Q37 8 44 12Q51 8 57 12Q63 8 69 12Q75 8 81 12V16Q75 20 69 16Q63 20 57 16Q51 20 44 16Q37 20 31 16Q25 20 19 16Q13 20 7 16Z"/><circle cx="19" cy="14" r="1.6" fill="white"/><circle cx="31" cy="14" r="1.6" fill="white"/><circle cx="57" cy="14" r="1.6" fill="white"/><circle cx="69" cy="14" r="1.6" fill="white"/></svg>`,
  frenchCut: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="8.5" width="76" height="11" rx="3"/><polygon points="20,10 24,14 20,18 16,14"/><polygon points="30,10 34,14 30,18 26,14"/><polygon points="58,10 62,14 58,18 54,14"/><polygon points="68,10 72,14 68,18 64,14"/></svg>`,
  sharedProng: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.2"><line x1="8" y1="9" x2="80" y2="9"/><line x1="8" y1="19" x2="80" y2="19"/><circle cx="18" cy="14" r="2.4" fill="white"/><circle cx="26" cy="14" r="2.4" fill="white"/><circle cx="34" cy="14" r="2.4" fill="white"/><circle cx="54" cy="14" r="2.4" fill="white"/><circle cx="62" cy="14" r="2.4" fill="white"/><circle cx="70" cy="14" r="2.4" fill="white"/></svg>`,
  channel: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="7.5" width="76" height="13" rx="2.5"/><line x1="10" y1="10.5" x2="78" y2="10.5"/><line x1="10" y1="17.5" x2="78" y2="17.5"/><rect x="18" y="11" width="6" height="6"/><rect x="27" y="11" width="6" height="6"/><rect x="55" y="11" width="6" height="6"/><rect x="64" y="11" width="6" height="6"/></svg>`,
  graduated: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 10.5L39 8H49L82 10.5V17.5L49 20H39L6 17.5Z"/><circle cx="19" cy="14" r="1.2" fill="white"/><circle cx="26" cy="14" r="1.7" fill="white"/><circle cx="34" cy="14" r="2.2" fill="white"/><circle cx="54" cy="14" r="2.2" fill="white"/><circle cx="62" cy="14" r="1.7" fill="white"/><circle cx="69" cy="14" r="1.2" fill="white"/></svg>`,
  petite: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.15"><rect x="6" y="10.5" width="76" height="7" rx="3.5"/><circle cx="20" cy="14" r="1.2" fill="white"/><circle cx="26" cy="14" r="1.2" fill="white"/><circle cx="32" cy="14" r="1.2" fill="white"/><circle cx="56" cy="14" r="1.2" fill="white"/><circle cx="62" cy="14" r="1.2" fill="white"/><circle cx="68" cy="14" r="1.2" fill="white"/></svg>`,
  split: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 12H24L38 8H50L64 12H82"/><path d="M6 16H24L38 20H50L64 16H82"/><line x1="6" y1="12" x2="6" y2="16"/><line x1="82" y1="12" x2="82" y2="16"/></svg>`,
  braided: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M8 10C16 10 20 18 28 18C36 18 40 10 48 10C56 10 60 18 68 18C74 18 78 14 80 12"/><path d="M8 18C16 18 20 10 28 10C36 10 40 18 48 18C56 18 60 10 68 10C74 10 78 14 80 16"/><circle cx="28" cy="14" r="1.3" fill="white"/><circle cx="48" cy="14" r="1.3" fill="white"/><circle cx="68" cy="14" r="1.3" fill="white"/></svg>`,
  doubleRow: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.15"><rect x="6" y="7" width="76" height="14" rx="5"/><circle cx="20" cy="11" r="1.2" fill="white"/><circle cx="27" cy="11" r="1.2" fill="white"/><circle cx="34" cy="11" r="1.2" fill="white"/><circle cx="54" cy="11" r="1.2" fill="white"/><circle cx="61" cy="11" r="1.2" fill="white"/><circle cx="68" cy="11" r="1.2" fill="white"/><circle cx="20" cy="17" r="1.2" fill="white"/><circle cx="27" cy="17" r="1.2" fill="white"/><circle cx="34" cy="17" r="1.2" fill="white"/><circle cx="54" cy="17" r="1.2" fill="white"/><circle cx="61" cy="17" r="1.2" fill="white"/><circle cx="68" cy="17" r="1.2" fill="white"/></svg>`,
  vintage: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="8" width="76" height="12" rx="6" stroke-dasharray="2 1.4"/><rect x="10" y="10.5" width="68" height="7" rx="3.5"/><circle cx="22" cy="14" r="1.5" fill="white"/><circle cx="32" cy="14" r="1.5" fill="white"/><circle cx="56" cy="14" r="1.5" fill="white"/><circle cx="66" cy="14" r="1.5" fill="white"/></svg>`,
  fiveStone: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="10" width="76" height="8" rx="4"/><circle cx="22" cy="14" r="2.2" fill="white"/><circle cx="31" cy="14" r="2.7" fill="white"/><circle cx="57" cy="14" r="2.7" fill="white"/><circle cx="66" cy="14" r="2.2" fill="white"/></svg>`,
  fullDetail: `<svg viewBox="0 0 88 28" fill="none" stroke="currentColor" stroke-width="1.15"><rect x="6" y="8" width="76" height="12" rx="6"/><line x1="12" y1="10.5" x2="76" y2="10.5" opacity="0.35"/><line x1="12" y1="17.5" x2="76" y2="17.5" opacity="0.35"/><circle cx="16" cy="14" r="1.4" fill="white"/><circle cx="22" cy="14" r="1.4" fill="white"/><circle cx="28" cy="14" r="1.4" fill="white"/><circle cx="34" cy="14" r="1.4" fill="white"/><circle cx="54" cy="14" r="1.4" fill="white"/><circle cx="60" cy="14" r="1.4" fill="white"/><circle cx="66" cy="14" r="1.4" fill="white"/><circle cx="72" cy="14" r="1.4" fill="white"/></svg>`,
};

const SHANK_SPECS: Array<{
  code: string;
  name: string;
  description: string;
  category: BandCategory;
  tagLabel: string;
  svgIcon: string;
  priceDelta: number;
  hasPave: boolean;
}> = [
  { code: '01', name: 'Classic Solitaire', description: 'Timeless rounded court profile', category: 'classic', tagLabel: 'Classic', svgIcon: BAND_SVGS.court, priceDelta: 1200, hasPave: false },
  { code: '02', name: 'Comfort Dome', description: 'Polished high-dome comfort band', category: 'classic', tagLabel: 'Classic', svgIcon: BAND_SVGS.dome, priceDelta: 1250, hasPave: false },
  { code: '03', name: 'Flat Modern', description: 'Architectural flat-edge silhouette', category: 'classic', tagLabel: 'Modern', svgIcon: BAND_SVGS.flat, priceDelta: 1280, hasPave: false },
  { code: '04', name: 'Knife Edge', description: 'Crisp faceted light-catching ridge', category: 'classic', tagLabel: 'Faceted', svgIcon: BAND_SVGS.knife, priceDelta: 1320, hasPave: false },
  { code: '05', name: 'Tapered Cathedral', description: 'Gracefully narrowing gallery shoulders', category: 'classic', tagLabel: 'Tapered', svgIcon: BAND_SVGS.cathedral, priceDelta: 1380, hasPave: false },
  { code: '06', name: 'Sculpted Band', description: 'Contoured ergonomic comfort profile', category: 'classic', tagLabel: 'Contour', svgIcon: BAND_SVGS.sculpted, priceDelta: 1350, hasPave: false },
  { code: '07', name: 'Half-Pavé', description: 'Micro-set diamond shoulders', category: 'pave', tagLabel: 'Pavé', svgIcon: BAND_SVGS.halfPave, priceDelta: 1750, hasPave: true },
  { code: '08', name: 'Micro-Pavé', description: 'Delicate continuous brilliance', category: 'pave', tagLabel: 'Pavé', svgIcon: BAND_SVGS.microPave, priceDelta: 1850, hasPave: true },
  { code: '09', name: 'Scalloped Pavé', description: 'Open-gallery scalloped diamond band', category: 'pave', tagLabel: 'Scallop', svgIcon: BAND_SVGS.scalloped, priceDelta: 1920, hasPave: true },
  { code: '10', name: 'French Cut Pavé', description: 'V-cut precision diamond accents', category: 'pave', tagLabel: 'French Cut', svgIcon: BAND_SVGS.frenchCut, priceDelta: 1980, hasPave: true },
  { code: '11', name: 'Shared-Prong Pavé', description: 'Minimal metal maximum sparkle', category: 'pave', tagLabel: 'Shared Prong', svgIcon: BAND_SVGS.sharedProng, priceDelta: 2050, hasPave: true },
  { code: '12', name: 'Channel Pavé', description: 'Sleek flush-set diamond walls', category: 'pave', tagLabel: 'Channel', svgIcon: BAND_SVGS.channel, priceDelta: 2100, hasPave: true },
  { code: '13', name: 'Graduated Pavé', description: 'Tapered brilliance toward the center', category: 'pave', tagLabel: 'Graduated', svgIcon: BAND_SVGS.graduated, priceDelta: 2080, hasPave: true },
  { code: '14', name: 'Petite Pavé', description: 'Ultra-slender 1.6mm diamond band', category: 'pave', tagLabel: 'Petite', svgIcon: BAND_SVGS.petite, priceDelta: 1890, hasPave: true },
  { code: '15', name: 'Split Shank', description: 'Dual-branch cathedral silhouette', category: 'sculpted', tagLabel: 'Split', svgIcon: BAND_SVGS.split, priceDelta: 1680, hasPave: false },
  { code: '16', name: 'Braided Pavé', description: 'Intertwined diamond-set twist', category: 'sculpted', tagLabel: 'Braided', svgIcon: BAND_SVGS.braided, priceDelta: 2350, hasPave: true },
  { code: '17', name: 'Double-Row Pavé', description: 'Twin rows of hand-set diamonds', category: 'pave', tagLabel: 'Double Row', svgIcon: BAND_SVGS.doubleRow, priceDelta: 2450, hasPave: true },
  { code: '18', name: 'Vintage Pavé', description: 'Milgrain-inspired heirloom detailing', category: 'pave', tagLabel: 'Vintage', svgIcon: BAND_SVGS.vintage, priceDelta: 2280, hasPave: true },
  { code: '19', name: 'Five-Stone Accent', description: 'Graduated side-stone brilliance', category: 'sculpted', tagLabel: 'Multi-Stone', svgIcon: BAND_SVGS.fiveStone, priceDelta: 2180, hasPave: true },
  { code: '20', name: 'Full-Detail Band', description: 'Signature gallery pavé composition', category: 'pave', tagLabel: 'Atelier Pavé', svgIcon: BAND_SVGS.fullDetail, priceDelta: 2420, hasPave: true },
];

export const SHANKS: ShankOption[] = SHANK_SPECS.map((spec) => ({
  id: `shank-${spec.code}`,
  code: spec.code,
  name: spec.name,
  description: spec.description,
  category: spec.category,
  tagLabel: spec.tagLabel,
  modelUrl: encodeURI(`./Models/Shanks/GF-Config-Shank-${spec.code} ShankBase - Render.3dm`),
  iconUrl: './images/Shanks/design.png',
  svgIcon: spec.svgIcon,
  priceDelta: spec.priceDelta,
  hasPave: spec.hasPave,
}));

export const SHAPES: ShapeOption[] = [
  { id: 'RD', fileCode: 'RD150', name: 'Round', shortLabel: 'Round', iconUrl: './images/Shapes/round.png', priceMultiplier: 1.05 },
  { id: 'OV', fileCode: 'OV150', name: 'Oval', shortLabel: 'Oval', iconUrl: './images/Shapes/oval.png', priceMultiplier: 1.0 },
  { id: 'CU', fileCode: 'CU150', name: 'Cushion', shortLabel: 'Cushion', iconUrl: './images/Shapes/cushion.png', priceMultiplier: 0.95 },
  { id: 'EL_CU', fileCode: 'EL CU150', name: 'Elongated Cushion', shortLabel: 'Elong. Cushion', iconUrl: './images/Shapes/cushion.png', elongated: true, priceMultiplier: 0.97 },
  { id: 'EM', fileCode: 'EM150', name: 'Emerald', shortLabel: 'Emerald', iconUrl: './images/Shapes/emerald.png', priceMultiplier: 0.98 },
  { id: 'AS', fileCode: 'AS150', name: 'Asscher', shortLabel: 'Asscher', iconUrl: './images/Shapes/asscher.png', priceMultiplier: 0.96 },
  { id: 'PS', fileCode: 'PS150', name: 'Pear', shortLabel: 'Pear', iconUrl: './images/Shapes/pear.png', priceMultiplier: 0.96 },
  { id: 'RT', fileCode: 'RT150', name: 'Radiant', shortLabel: 'Radiant', iconUrl: './images/Shapes/radiant.png', priceMultiplier: 0.95 },
  { id: 'MQ', fileCode: 'MQ150', name: 'Marquise', shortLabel: 'Marquise', iconUrl: './images/Shapes/marquise.png', priceMultiplier: 0.94 },
];

export const CARAT_WEIGHTS: CaratOption[] = [
  { value: 1.0, label: '1.00', diameterMm: '6.5 mm', proportionLabel: 'Delicate', scaleFactor: 0.88, baseStonePrice: 4200 },
  { value: 1.5, label: '1.50', diameterMm: '7.4 mm', proportionLabel: 'Classic', scaleFactor: 1.0, baseStonePrice: 6200 },
  { value: 2.0, label: '2.00', diameterMm: '8.1 mm', proportionLabel: 'Signature', scaleFactor: 1.1, baseStonePrice: 9400 },
  { value: 2.5, label: '2.50', diameterMm: '8.8 mm', proportionLabel: 'Statement', scaleFactor: 1.18, baseStonePrice: 13800 },
  { value: 3.0, label: '3.00', diameterMm: '9.3 mm', proportionLabel: 'Grand', scaleFactor: 1.25, baseStonePrice: 18900 },
];

const ALL_SHAPES: ShapeId[] = ['RD', 'CU', 'EL_CU', 'AS', 'EM', 'PS', 'RT', 'MQ', 'OV'];

export const SETTINGS: SettingOption[] = [
  {
    id: 'head-01',
    folder: 'Head-01',
    name: 'Hidden Halo',
    shortLabel: 'Hidden Halo',
    supportedShapes: ['RD'],
    priceDelta: 680,
    svgIcon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.15"><circle cx="20" cy="20" r="10.5"/><circle cx="20" cy="20" r="14" stroke-dasharray="1.5 2.2"/><polygon points="20,10.5 26.5,14 29.5,20 26.5,26 20,29.5 13.5,26 10.5,20 13.5,14"/><circle cx="13" cy="13" r="1.4" fill="white"/><circle cx="27" cy="13" r="1.4" fill="white"/><circle cx="13" cy="27" r="1.4" fill="white"/><circle cx="27" cy="27" r="1.4" fill="white"/></svg>`,
  },
  {
    id: 'head-02',
    folder: 'Head-02',
    name: 'Classic 4-Prong',
    shortLabel: '4-Prong',
    supportedShapes: ['RD'],
    priceDelta: 520,
    svgIcon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.15"><circle cx="20" cy="20" r="11"/><polygon points="20,9.5 27,13 30.5,20 27,27 20,30.5 13,27 9.5,20 13,13"/><circle cx="20" cy="20" r="5.5"/><line x1="12.5" y1="12.5" x2="16" y2="16"/><line x1="27.5" y1="12.5" x2="24" y2="16"/><line x1="12.5" y1="27.5" x2="16" y2="24"/><line x1="27.5" y1="27.5" x2="24" y2="24"/></svg>`,
  },
  {
    id: 'head-03',
    folder: 'Head-03',
    name: 'Pavé Prong Gallery',
    shortLabel: 'Pavé Gallery',
    supportedShapes: ALL_SHAPES,
    priceDelta: 610,
    svgIcon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.15"><circle cx="20" cy="20" r="11.5"/><circle cx="20" cy="20" r="6"/><path d="M20 8.5L23.5 14.5L31.5 20L23.5 25.5L20 31.5L16.5 25.5L8.5 20L16.5 14.5Z"/><circle cx="11.5" cy="11.5" r="1.5" fill="white"/><circle cx="28.5" cy="11.5" r="1.5" fill="white"/><circle cx="11.5" cy="28.5" r="1.5" fill="white"/><circle cx="28.5" cy="28.5" r="1.5" fill="white"/></svg>`,
  },
  {
    id: 'head-04',
    folder: 'Head-04',
    name: 'Cathedral Prong',
    shortLabel: 'Cathedral',
    supportedShapes: ['RD'],
    priceDelta: 590,
    svgIcon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.15"><circle cx="20" cy="20" r="10.5"/><polygon points="20,9.5 29,15 29,25 20,30.5 11,25 11,15"/><circle cx="20" cy="20" r="5"/><line x1="20" y1="7" x2="20" y2="10"/><line x1="20" y1="30" x2="20" y2="33"/><line x1="7" y1="20" x2="10" y2="20"/><line x1="30" y1="20" x2="33" y2="20"/></svg>`,
  },
  {
    id: 'head-05',
    folder: 'Head-05',
    name: 'Sculpted Basket',
    shortLabel: '6-Prong Crown',
    supportedShapes: ['RD'],
    priceDelta: 640,
    svgIcon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.15"><circle cx="20" cy="20" r="11"/><circle cx="20" cy="20" r="5.5"/><line x1="20" y1="7.5" x2="20" y2="14.5"/><line x1="20" y1="25.5" x2="20" y2="32.5"/><line x1="9.2" y1="13.8" x2="15.2" y2="17.2"/><line x1="24.8" y1="22.8" x2="30.8" y2="26.2"/><line x1="30.8" y1="13.8" x2="24.8" y2="17.2"/><line x1="15.2" y1="22.8" x2="9.2" y2="26.2"/></svg>`,
  },
  {
    id: 'head-06',
    folder: 'Head-06',
    name: 'Cathedral Pavé',
    shortLabel: 'Tulip Pavé',
    supportedShapes: ['RD'],
    priceDelta: 740,
    svgIcon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.15"><circle cx="20" cy="20" r="10"/><path d="M12 10 Q20 14 28 10 Q26 20 28 30 Q20 26 12 30 Q14 20 12 10Z"/><circle cx="20" cy="20" r="4.8"/><circle cx="11.5" cy="11.5" r="1.2" fill="white"/><circle cx="28.5" cy="11.5" r="1.2" fill="white"/><circle cx="11.5" cy="28.5" r="1.2" fill="white"/><circle cx="28.5" cy="28.5" r="1.2" fill="white"/></svg>`,
  },
  {
    id: 'head-07',
    folder: 'Head-07',
    name: 'Minimalist Peg',
    shortLabel: 'Solitaire Peg',
    supportedShapes: ['RD'],
    priceDelta: 480,
    svgIcon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.15"><circle cx="20" cy="20" r="10.5"/><circle cx="20" cy="20" r="5.8"/><line x1="20" y1="9.5" x2="20" y2="14.2"/><line x1="20" y1="25.8" x2="20" y2="30.5"/><line x1="9.5" y1="20" x2="14.2" y2="20"/><line x1="25.8" y1="20" x2="30.5" y2="20"/></svg>`,
  },
  {
    id: 'head-08',
    folder: 'Head-08',
    name: 'Pavé Halo',
    shortLabel: 'Pavé Halo',
    supportedShapes: ['RD'],
    priceDelta: 890,
    svgIcon: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.05"><circle cx="20" cy="20" r="14.2"/><circle cx="20" cy="20" r="8.6"/><circle cx="20" cy="8.4" r="1.3" fill="white"/><circle cx="20" cy="31.6" r="1.3" fill="white"/><circle cx="8.4" cy="20" r="1.3" fill="white"/><circle cx="31.6" cy="20" r="1.3" fill="white"/><circle cx="11.8" cy="11.8" r="1.3" fill="white"/><circle cx="28.2" cy="11.8" r="1.3" fill="white"/><circle cx="11.8" cy="28.2" r="1.3" fill="white"/><circle cx="28.2" cy="28.2" r="1.3" fill="white"/></svg>`,
  },
];

export const METALS: MetalOption[] = [
  {
    id: 'white-gold',
    name: '18K White Gold',
    shortName: 'White Gold',
    subtitle: '750 Au · Included',
    swatchUrl: encodeURI('./images/Metals/White Gold.png'),
    materialUrl: './metal/white.pmat',
    priceDelta: 0,
  },
  {
    id: 'yellow-gold',
    name: '18K Yellow Gold',
    shortName: 'Yellow Gold',
    subtitle: '750 Au · Included',
    swatchUrl: encodeURI('./images/Metals/Yellow Gold.png'),
    materialUrl: './metal/yellow.pmat',
    priceDelta: 0,
  },
  {
    id: 'rose-gold',
    name: '18K Rose Gold',
    shortName: 'Rose Gold',
    subtitle: '750 Au · Included',
    swatchUrl: encodeURI('./images/Metals/Rose Gold.png'),
    materialUrl: './metal/rose.pmat',
    priceDelta: 0,
  },
  {
    id: 'platinum',
    name: 'Platinum 950',
    shortName: 'Platinum',
    subtitle: '950 Pt · +$450',
    swatchUrl: encodeURI('./images/Metals/White Gold.png'),
    materialUrl: './materials/metal/platinum-950.pmat',
    priceDelta: 450,
    isCoolPlatinum: true,
  },
];

export const GEMSTONES: GemstoneOption[] = [
  {
    id: 'diamond',
    name: 'White Diamond',
    shortName: 'Diamond',
    subtitle: 'GIA Brilliant',
    swatchUrl: './images/silver.png',
    materialUrl: './assets/center-diamond-material.dmat',
    priceFactor: 1.0,
  },
  {
    id: 'sapphire',
    name: 'Blue Sapphire',
    shortName: 'Sapphire',
    subtitle: 'Royal Ceylon',
    swatchUrl: './images/blue.png',
    materialUrl: './materials/gem/sapphire-1.dmat',
    priceFactor: 0.72,
  },
  {
    id: 'ruby',
    name: 'Pigeon Blood Ruby',
    shortName: 'Ruby',
    subtitle: 'Burmese Red',
    swatchUrl: './images/ruby.png',
    materialUrl: './materials/gem/ruby-1.dmat',
    priceFactor: 0.78,
  },
  {
    id: 'emerald',
    name: 'Colombian Emerald',
    shortName: 'Emerald',
    subtitle: 'Muzo Green',
    swatchUrl: './images/green.png',
    materialUrl: './materials/gem/emerald-1.dmat',
    priceFactor: 0.75,
  },
];

export const CURATED_PRESETS: CuratedPreset[] = [
  {
    id: 'timeless-solitaire',
    name: 'Timeless Solitaire',
    tagline: '1.50 ct Round · White Gold',
    selection: {
      shankId: 'shank-01',
      settingId: 'head-03',
      shapeId: 'RD',
      carat: 1.5,
      metalId: 'white-gold',
      gemstoneId: 'diamond',
    },
  },
  {
    id: 'parisian-rose',
    name: 'Parisian Rose',
    tagline: '2.00 ct Oval · Micro-Pavé',
    selection: {
      shankId: 'shank-08',
      settingId: 'head-03',
      shapeId: 'OV',
      carat: 2.0,
      metalId: 'rose-gold',
      gemstoneId: 'diamond',
    },
  },
  {
    id: 'royal-sapphire',
    name: 'Royal Sapphire',
    tagline: '2.00 ct Halo · Platinum',
    selection: {
      shankId: 'shank-11',
      settingId: 'head-08',
      shapeId: 'RD',
      carat: 2.0,
      metalId: 'platinum',
      gemstoneId: 'sapphire',
    },
  },
  {
    id: 'emerald-twist',
    name: 'Emerald Twist',
    tagline: '2.50 ct Braided · Yellow Gold',
    selection: {
      shankId: 'shank-16',
      settingId: 'head-03',
      shapeId: 'EM',
      carat: 2.5,
      metalId: 'yellow-gold',
      gemstoneId: 'emerald',
    },
  },
];

export const RING_SIZES: RingSizeOption[] = [
  { label: 'US 4 (EU 47)', us: '4', eu: 47 },
  { label: 'US 4.5 (EU 48)', us: '4.5', eu: 48 },
  { label: 'US 5 (EU 49)', us: '5', eu: 49 },
  { label: 'US 5.5 (EU 51)', us: '5.5', eu: 51 },
  { label: 'US 6 (EU 52)', us: '6', eu: 52 },
  { label: 'US 6.5 (EU 53)', us: '6.5', eu: 53 },
  { label: 'US 7 (EU 54)', us: '7', eu: 54 },
  { label: 'US 7.5 (EU 56)', us: '7.5', eu: 56 },
  { label: 'US 8 (EU 57)', us: '8', eu: 57 },
  { label: 'US 8.5 (EU 58)', us: '8.5', eu: 58 },
  { label: 'US 9 (EU 60)', us: '9', eu: 60 },
  { label: 'US 9.5 (EU 61)', us: '9.5', eu: 61 },
  { label: 'US 10 (EU 62)', us: '10', eu: 62 },
];

export function getShankById(id: string): ShankOption {
  return SHANKS.find((s) => s.id === id) ?? SHANKS[0];
}

export function getShapeById(id: ShapeId): ShapeOption {
  return SHAPES.find((s) => s.id === id) ?? SHAPES[0];
}

export function getSettingById(id: string): SettingOption {
  return SETTINGS.find((s) => s.id === id) ?? SETTINGS[2];
}

export function getCaratOption(value: number): CaratOption {
  return CARAT_WEIGHTS.find((c) => c.value === value) ?? CARAT_WEIGHTS[1];
}

export function getMetalById(id: MetalId): MetalOption {
  return METALS.find((m) => m.id === id) ?? METALS[0];
}

export function getGemstoneById(id: GemstoneId): GemstoneOption {
  return GEMSTONES.find((g) => g.id === id) ?? GEMSTONES[0];
}

export function getHeadModelUrl(settingId: string, shapeId: ShapeId): string {
  const setting = getSettingById(settingId);
  const shape = setting.supportedShapes.includes(shapeId) ? getShapeById(shapeId) : getShapeById('RD');
  const fileCode = setting.id === 'head-03' ? shape.fileCode : 'RD150';
  return encodeURI(`./Models/Heads/${setting.folder}/GF-Config-${setting.folder}-${fileCode} - Render.glb`);
}

export function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function calculatePrice(selection: ConfigSelection): PriceBreakdown {
  const shank = getShankById(selection.shankId);
  const setting = getSettingById(selection.settingId);
  const shape = getShapeById(selection.shapeId);
  const carat = getCaratOption(selection.carat);
  const metal = getMetalById(selection.metalId);
  const gemstone = getGemstoneById(selection.gemstoneId);

  const shankPrice = shank.priceDelta;
  const settingPrice = setting.priceDelta;
  const stonePrice = Math.round(carat.baseStonePrice * shape.priceMultiplier * gemstone.priceFactor);
  const metalPrice = metal.priceDelta;
  const total = shankPrice + settingPrice + stonePrice + metalPrice;

  return {
    shankPrice,
    settingPrice,
    stonePrice,
    metalPrice,
    total,
    formatted: formatCurrency(total),
  };
}
