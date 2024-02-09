
import Products, { applyVariant } from "./product/Products";
import { setupViewer } from "./viewer/Viewer";

import { Scene, ViewerApp } from "webgi";
import { MaterialPresetPlugin } from "./viewer/MaterialPresetPlugin";
import { getDiamondUrl, getMaterialUrl } from "./viewer/Shared";
import Diamond from "./product/Diamond";
declare global {
  interface Window {
    webgiViewer: ViewerApp;
    selectedProducts:{
      "productId": number,
      "variantId": number,
      "alloys": string[],
      "stones":  {"id": number, "position": string}[]
    }
  }
}
window.selectedProducts={
  "productId": -1,
  "variantId": -1,
  "alloys": [],
  "stones":  []
}


export default async function show3d(id: number) {
  renderDiamonds();

  const show3dComponent = document.getElementById("canvas-div") as HTMLElement;

  const canvas = show3dComponent.querySelector(
    "#webGI-canvas"
  ) as HTMLCanvasElement;
  if (!(window as any).webgiViewer) {
    await setupViewer(canvas);

  }
  fetch(`https://traumwerkdesign.de/api/getProductConfig/${id}`)
.then((res) => res.json())
.then(async (data) => {
  const variant = data.data.variants[0]
  
 
  const alloys: Record<string, Alloy[]> = {};
  variant.alloys.forEach((alloy: any) => {
    if (alloys[alloy.layer]) {
      alloys[alloy.layer].push(alloy);
    } else {
      alloys[alloy.layer] = [];
      alloys[alloy.layer].push(alloy);
    }
  });
applyVariant(variant.id,alloys,variant.stoneconfigs,variant.model_link)
  


})
 
    
  
  window.webgiViewer.scene.activeCamera.target.set(0, 0, 0);
  window.webgiViewer.scene.activeCamera.targetUpdated();

  const closeButton = show3dComponent.querySelector(
    ".close-button"
  ) as any;

  if (closeButton['eventListenerAdded']) {
    closeButton.removeEventListener("click", closeButton['eventHandler']);
  }
  const closeHandler = () => {
    document.getElementById("details")!.style.display = "none";
    document.getElementById("variant")!.innerHTML = "";
    document.getElementById("stones")!.innerHTML = "";
    document.getElementById("ProductOptions")!.style.display = "none";
    show3dComponent.style.visibility = "hidden";
    clearScene();
  };

  closeButton.addEventListener("click", closeHandler);
  closeButton['eventListenerAdded'] = true;
  closeButton['eventHandler'] = closeHandler;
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
 

  const showCarat = document.getElementById("carat") as any;
  if (showCarat['eventListenerAdded']) {
    showCarat.removeEventListener("click", showCarat['eventHandler']);
  }
  const caratHandler = () => {
    document.getElementById("details")!.style.display = "none";
    document.getElementById("ProductOptions")!.innerHTML=""
    document.getElementById("ProductOptions")!.style.display = "flex";
    fetch(`https://traumwerkdesign.de/api/getProductConfig/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const variants = data.data.variants;
        variants.forEach((element: any) => {
          const a:Record<string, Alloy[]> = {};
          element.alloys.forEach((alloy: Alloy) => {
            if (a[alloy.layer]) {
              a[alloy.layer].push(alloy);
            } else {
              a[alloy.layer] = [];
              a[alloy.layer].push(alloy);
            }
          });
          const products = Products(
            element.id,
            element.name,
            a,
            element.stoneconfigs,
            element.model_link
          );
          document.getElementById("ProductOptions")?.appendChild(products!);
        });
        document.getElementById("ProductOptions")?.appendChild(Close());
      });

    document.getElementById("ProductOptions")!.style.display = "flex";
    const alloyContainer = document.getElementById("ProductOptions")!;
    alloyContainer.innerHTML = "";
  };
  showCarat.addEventListener("click", caratHandler);
  showCarat['eventListenerAdded'] = true;
  showCarat['eventHandler'] = caratHandler;

  function renderDiamonds() {
    const DiamondsContainer = document.getElementById("diamond")!;
    DiamondsContainer.addEventListener("click", () => {
      document.getElementById("details")!.style.display = "none";
      const sij = document.getElementById("ProductOptions")!;
    
   

      sij.style.display = "flex";
      sij.innerHTML = "";
      const diamondDiv = Diamond();
      sij.appendChild(diamondDiv);
    });
  }

 
  return show3dComponent;
}

export function Close() {
  let temp = document.createElement("template");
  const html = /*html*/ `
  <img id="CloseProduct"  src="./Union (4).png"/>`;
  temp.innerHTML = html.trim();
  const closeButton = temp.content.firstElementChild as HTMLElement;

  closeButton.addEventListener("click", () => {
    
    document.getElementById("ProductOptions")!.style.display = "none";
    document.getElementById("ProductOptions")!.innerHTML=""
   
  });
  
 

  return closeButton;
}

interface Alloy {
  label: string;
  name: string;
  layer: string;
}