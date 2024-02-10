import Variants from "./Variants";
import { setupViewer } from "../viewer/Viewer";


import StoneConfig from "./StoneConfig";
import { getDiamondUrl, getMaterialUrl } from "../viewer/Shared";
import { MaterialPresetPlugin } from "../viewer/MaterialPresetPlugin";
import { determinePrice } from "./Price";

let currentSelectedCarat: HTMLElement | null = null;
function handleClickCarat(clickedCarat: HTMLElement) {
    if (currentSelectedCarat) {
        currentSelectedCarat.classList.remove("selected-carat")
    }
    currentSelectedCarat = clickedCarat;
    currentSelectedCarat.classList.add("selected-carat")
}

export default function Option(
    variantId:number,
  caratName: string,
  metals: any,
  stones: any[],
  model: string,
  id:any
) {
  const caratRegex = /\b\d+(\.\d+)?ct\b/;
  const matchedCarat = caratName.match(caratRegex);
  const displayCarat = matchedCarat ? matchedCarat[0] : "null";

  const caratButton = document.createElement("button");
  caratButton.className = "caratName"
    caratButton.innerText = displayCarat;

  caratButton.addEventListener("click", async (): Promise<any> => {
    document.getElementById("checkout-variant")!.innerHTML=displayCarat
    await applyVariant(variantId,metals,stones,model,id,caratButton)
    determinePrice()
  });
  const firstCaratButton = document.querySelector(".caratName")as HTMLElement ;
  if (firstCaratButton) {
      handleClickCarat(firstCaratButton);
  }

  return caratButton;
}

export async function applyVariant(variantId:number,metals:any,stones:any[],model:string,id:any,caratButton?:any){
    window.selectedProducts.variantId=variantId


    if(caratButton){
        handleClickCarat(caratButton);
    }

    const canvas = document.getElementById(
      "#webGI-canvas"
    ) as HTMLCanvasElement;
    const camera = (window as any).webgiViewer.scene.activeCamera.toJSON();
    clearScene();
    if (!(window as any).webgiViewer) {
      setupViewer(canvas);
    }
    await (window as any).webgiViewer.load(model);
    (window as any).webgiViewer.scene.activeCamera.fromJSON(camera);
    renderMetals(metals,id);
    renderStones(stones,id);
    const alloy =(Object.values(metals)[0]as any)[0] as any;
    const b = alloy.label;

    const s=b.replace(/^\d+\s*/, '');

  ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
    alloy.layer,
    getMaterialUrl(s)
  );
  const c = stones[0].layer;

  const d = stones[0].hash;

  let asa= await (await fetch(`https://traumwerkdesign.de/api/getStones/${d}`)).json();






 ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
    c,
    getDiamondUrl(asa.data[0].type)

  );
}
const clearScene = () => {
    const viewer = (window as any).webgiViewer;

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

  function renderMetals(metals: any[],id:any) {
    const variantsContainer = document.getElementById("variant")!;
    variantsContainer.innerHTML = "";

    const a = Object.keys(metals);
    const b = Object.values(metals);

    const variantElement = Variants(a, a, b,id);
    variantsContainer.appendChild(variantElement);
  }
  function renderStones(stones: any[],id:any) {
    const stonesContainer = document.getElementById("stones")!;
    stonesContainer.innerHTML = "";
    stones.forEach((stone: any) => {
      let hash = stone.hash;
      fetch(`https://traumwerkdesign.de/api/getStones/${hash}`)
        .then((res) => res.json())
        .then((data: any) => {
          const stonesData = data.data;
          const stonesElement = StoneConfig(stone.layer, stonesData,stone.position);
          stonesContainer.appendChild(stonesElement);
        });
    });
  }
