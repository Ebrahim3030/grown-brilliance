import Variants from "./Variants";
import { setupViewer } from "../viewer/Viewer";
import StoneConfig from "./StoneConfig";
import { getDiamondUrl, getMaterialUrl } from "../viewer/Shared";
import { MaterialPresetPlugin } from "../viewer/MaterialPresetPlugin";
import { determinePrice } from "./Price";
import { API_DATA } from "../../API_DATA";
import { ProductConfig, Variant } from "../../api";
import { Checkout } from "../Checkout";

let allCaratButtones: HTMLButtonElement[] = [];
export function handleClickCarat(clickedCarat: HTMLElement) {
  clickedCarat.classList.add("selected-carat");
}

export default function Products(variant: Variant, config: ProductConfig) {
  const caratButton = document.createElement("button");
  caratButton.className = "caratName";
  caratButton.innerText = variant.name;

  caratButton.addEventListener("click", async (): Promise<any> => {
    await applyVariant(variant, config, caratButton);
    caratButton.classList.add("selected-carat");
    determinePrice(config.id, variant.id);
  });

  allCaratButtones.push(caratButton);
  return caratButton;
}

export async function applyVariant(
  variant: Variant,
  config: ProductConfig,
  caratButton?: any
) {
  window.selectedProducts.variantId = variant.id;
  const stones = [];
  const stones1 = [];
  if (variant.stoneconfigs) {
    for (let i = 0; i < variant.stoneconfigs.length; i++) {
      const hash = variant.stoneconfigs[i].hash;
      const position = variant.stoneconfigs[i].position;
      const data2 = await window.tapi.getStones(hash); 
      let j =0;
      while(j < data2.length && data2[j]?.kind !== "Natural") j++;
      const stoneId = data2[j]?.id;
      const name = data2[j].type
      if (!stoneId) {
        continue;
      }
      stones1.push({ id: stoneId, position: position , name });
      stones.push(data2[0]);
    }
  }

  determinePrice(window.selectedProducts.productId, variant.id, [variant.alloys[0]], stones1);

  Checkout(); // todo call this when stone change also...

  allCaratButtones.forEach((button) => {
    button.classList.remove("selected-carat");
  });

  const canvas = document.getElementById("#webGI-canvas") as HTMLCanvasElement;
  clearScene();
  if (!window.webgiViewer) {
    await setupViewer(canvas);
  }

  window.webgiViewer.renderEnabled = false;

  await window.webgiViewer.load(API_DATA.PROXY_URL + variant.model_link);

  await ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
    variant.alloys[0].layer,
    getMaterialUrl(variant.alloys[0].name)
  );
  // const stones = await window.tapi.getStones(variant.stoneconfigs?.[0]?.hash);
  variant.stoneconfigs?.forEach(async (config, i) => {
    const stones = await window.tapi.getStones(config?.hash);
    const selectedStone = stones.find((s) => s.id === window.selectedProducts.stones.find(ss => ss.position === config.position)?.id)
    const diamondUrl = stones[0]?.type ? getDiamondUrl(selectedStone?.type ?? stones[0].type) : undefined;
    
    if (diamondUrl) {
      ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
        config?.layer,
        diamondUrl
      );
    }
  });

  window.webgiViewer.renderEnabled = true;

  API_DATA.FIT_TO_VIEW && (await window.webgiViewer.fitToView());

  renderMetals(config, variant);
  renderStones(config, variant);
}

const clearScene = () => {
  const viewer = window.webgiViewer;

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

function renderMetals(product: ProductConfig, variant: any) {
  const variantsContainer = document.getElementById("variant")!;
  variantsContainer.innerHTML = "";

  const variantElement = Variants(product, variant);
  variantsContainer.appendChild(variantElement);
}
function renderStones(product: ProductConfig, variant: any) {
  const stonesContainer = document.getElementById("stones")!;
  stonesContainer.innerHTML = "";
  if (variant.stoneconfigs) {
    variant.stoneconfigs.forEach(async (stone: any) => {
      const stones = await window.tapi.getStones(stone.hash);
      const stonesElement = StoneConfig(stone.layer, stones, stone.position);
      stonesContainer.appendChild(stonesElement);

      function getUniqueKinds(stones: any) {
        const uniqueKinds: string[] = [];

        stones.forEach((stone: any) => {
          const kind = stone.kind;
          if (!uniqueKinds.includes(kind)) {
            uniqueKinds.push(kind);
          }
        });
        return uniqueKinds;
      }

      const uniqueKinds: any = getUniqueKinds(stones);
      window.stoneKind = uniqueKinds;
      const hasNaturalAndLab =
        window.stoneKind.includes("Natural") &&
        window.stoneKind.includes("Lab");
      if (!hasNaturalAndLab) {
        if (window.stoneKind.includes("Natural")) {
          window.selecetedStoneKind = "Natural";
          document.getElementById("diamond")!.style.display = "none";
        } else {
          window.selecetedStoneKind = "Lab";
          document.getElementById("diamond")!.style.display = "none";
        }
      } else {
        document.getElementById("diamond")!.style.display = "flex";
      }
    });
  }
}

const slider: HTMLElement | null = document.querySelector("#ProductOptions");

if (slider) {
  let isDown: boolean = false;
  let startX: number;
  let scrollLeft: number;

  slider.addEventListener("mousedown", (e: MouseEvent) => {
    isDown = true;
    slider.style.cursor = "grabbing";
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });

  slider.addEventListener("mouseleave", () => {
    isDown = false;
    slider.style.cursor = "grab";
  });

  slider.addEventListener("mouseup", () => {
    isDown = false;
    slider.style.cursor = "grab";
  });

  slider.addEventListener("mousemove", (e: MouseEvent) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = x - startX;
    slider.scrollLeft = scrollLeft - walk;
  });
}
