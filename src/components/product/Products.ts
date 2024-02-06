import Variants from "./Variants";
import { setupViewer } from "../viewer/Viewer";

import Diamond from "./Diamond";
import StoneConfig from "./StoneConfig";

export default function Option(
  caratName: string,
  metals: any,
  stones: any[],
  model: string
) {
  const caratRegex = /\b\d+(\.\d+)?ct\b/;
  const matchedCarat = caratName.match(caratRegex);
  const displayCarat = matchedCarat ? matchedCarat[0] : "Unknown Carat";

  let temp = document.createElement("template");
  const html = /*html*/ `<button class="caratName" >
       
        
        <span style="color: black; font-size: 8px; margin-top: 3px;">${displayCarat}</span>
        
    </button>`;
  html.trim();
  temp.innerHTML = html;
  const caratButton = temp.content.firstElementChild as HTMLElement;

  caratButton.addEventListener("click", async (): Promise<any> => {
    handleClickCarat(caratButton);

    const canvas = document.getElementById(
      "#webGI-canvas"
    ) as HTMLCanvasElement;
    const camera = (window as any).webgiViewer.scene.activeCamera.toJSON();
    clearScene();
    if (!(window as any).webgiViewer) {
      setupViewer(canvas);

      //   ((window as any).webgiViewer.scene as Scene).addEventListener('addSceneObject',()=>{

      // const a =configurations1[0].variants[0].name
      // const b= configurations1[0].variants[0].alloys[0].name;
      // ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(a, getMaterialUrl(b));
      // const c =configurations1[0].stone_configs[0].name
      // const d= configurations1[0].stone_configs[0].stonesOptions[0].name;
      // ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(c, getDiamondUrl(d));
      // const e =configurations1[0].stone_configs[1].name;

      // ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(e, getDiamondUrl(d));

      //   })
    }
    await (window as any).webgiViewer.load(model);
    (window as any).webgiViewer.scene.activeCamera.fromJSON(camera);
    renderMetals(metals);
    renderStones(stones);
  });
  const firstCaratButton = document.querySelector(".caratName")as HTMLElement ;
  if (firstCaratButton) {
      firstCaratButton.style.fontWeight = "bold";
      firstCaratButton.style.borderWidth = "2px";
      currentSelectedCarat = firstCaratButton; // Update the currentSelectedCarat
  }

  function renderMetals(metals: any[]) {
    const variantsContainer = document.getElementById("variant")!;
    variantsContainer.innerHTML = "";

    const a = Object.keys(metals);
    const b = Object.values(metals);

    const variantElement = Variants(a, a, b);
    variantsContainer.appendChild(variantElement);
  }
  function renderStones(stones: any[]) {
    const stonesContainer = document.getElementById("stones")!;
    stonesContainer.innerHTML = "";
    stones.forEach((stone: any) => {
      let hash = stone.hash;
      fetch(`https://traumwerkdesign.de/api/getStones/${hash}`)
        .then((res) => res.json())
        .then((data: any) => {
          const stonesData = data.data;
          const stonesElement = StoneConfig(stone.layer, stonesData);
          stonesContainer.appendChild(stonesElement);
        });
    });
  }

  const clearScene = () => {
    const viewer = (window as any).webgiViewer;
    console.log("clearing scene");
    viewer!.scene.modelRoot.children.forEach((model: any) => {
      // @ts-ignore
      model?.dispose?.();
    });
    viewer?.scene.disposeSceneModels();

    //materials
    // const manager = viewer?.getManager();
    // if (!manager) return;
    // for (const material of manager!.materials!.getAllMaterials()) {
    //   if ((material as any).isDiamondMaterial) {
    //     material.dispose();
    //   }
    // }

    // viewer?.getPluginByType<any>("Diamond")?.disposeAllCacheMaps();
  };

  return caratButton;
}

export function Close() {
  let temp = document.createElement("template");
  const html = /*html*/ `
    <img id="CloseProduct"  src="./Union (4).png"/>`;
  temp.innerHTML = html.trim();
  const closeButton = temp.content.firstElementChild as HTMLElement;

  closeButton.addEventListener("click", () => {
    document.getElementById("ProductOptions")!.style.display = "none";
  });

  return closeButton;
}
let currentSelectedCarat: HTMLElement | null = null;
function handleClickCarat(clickedCarat: HTMLElement) {
  if (currentSelectedCarat) {
    currentSelectedCarat.style.fontWeight = "normal";
    currentSelectedCarat.style.borderWidth = "1px";
  }

  clickedCarat.style.fontWeight = "bold";
  clickedCarat.style.borderWidth = "2px";

  currentSelectedCarat = clickedCarat;
}
