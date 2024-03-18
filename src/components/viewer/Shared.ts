
const metalMaterialMap: any = {
  '585gy': 'gold-yellow-750.pmat',
  '585gw': 'gold-white-750.pmat',
  '585gwp': 'gold-white-750.pmat',
  '585gr': 'gold-rose-750.pmat',
  '750gy': 'gold-yellow-750.pmat',
  '750gw': 'gold-white-750.pmat',
  '750gwp': 'gold-white-750.pmat',
  '750gr': 'gold-rose-750.pmat',
  // '585gy': '585 Yellow Gold',
  // '585gw': '585 White Gold',
  // '585gwp': '585 White Gold (Palladium)',
  // '585gr': '585 Rose Gold',
  // '750gy': '750 Yellow Gold',
  // '750gw': '750 White Gold',
  // '750gwp': '750 White Gold (Palladium)',
  // '750gr': '750 Rose Gold',
}

const metalImageMap: any = {
  // "Yellow Gold": "yellowgold.png",
  // "White Gold": "whitegold.png",
  // "Rose Gold": "rosegold.png",
  '585gy': 'yellowgold.png',
  '585gw': 'whitegold.png',
  '585gwp': 'whitegold.png',
  '585gr': 'rosegold.png',
  '750gy': 'yellowgold.png',
  '750gw': 'whitegold.png',
  '750gwp': 'whitegold.png',
  '750gr': 'rosegold.png',
}


const diamondLabelMap: any = {
  "diamond": "Diamant",
  "sapphire": "Saphir",
  "ruby": "Rubin",
  "emerald": "Smaragd",
  "cubiczirconia": "Zirkonia",
}
const diamondLabelMapEnglish: any = {
  "diamond": "Diamond",
    "sapphire": "Sapphire",
    "ruby": "Ruby",
    "emerald": "Emerald",
    "cubiczirconia": "Circonia",
}

const diamondMaterialMap: any = {
  "diamond": "diamond-white-1.dmat",
  "sapphire": "sapphire-1.dmat",
  "ruby": "ruby-1.dmat",
  "emerald": "emerald-1.dmat",
  "cubiczirconia": "diamond-white-1.dmat",
}

export function getMaterialUrl(name: string) {
  return `/materials/metal/${metalMaterialMap[name] ?? 'gold-yellow-750.pmat'}`;
    //
    // switch (name) {
    //   case "Yellow Gold":
    //     return "/materials/metal/gold-yellow-750.pmat";
    //   case "White Gold":
    //     return "/materials/metal/gold-white-750.pmat";
    //   case "Rose Gold":
    //     return "/materials/metal/gold-rose-750.pmat";
    // }
    //
    // return "";
  }

export function getMetalMaterialImage(name: string){
    return metalImageMap[name] ?? 'whitegold.png';
}

export function getDiamondLabel(name: string) {
  return diamondLabelMapEnglish[name] ?? 'Diamond';
}

export function getDiamondUrl(name: string) {
  return `/materials/gem/${diamondMaterialMap[name] ?? 'diamond-white-1.dmat'}`;
    // switch (name) {
    //   case "ruby":
    //     return "/materials/gem/ruby-1.dmat";
    //   case "diamond":
    //     return "/materials/gem/diamond-white-1.dmat";
    //   case "yellow sapphire":
    //     return "/materials/gem/sapphire-yellow.dmat";
    //   case "emerland":
    //     return "/materials/gem/emerald-1.dmat";
    //   case "sapphire":
    //     return "/materials/gem/sapphire-1.dmat";
    // }

    // return "";
  }
