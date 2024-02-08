
import Products from "./product/Products";
import { setupViewer } from "./viewer/Viewer";

import { Scene, ViewerApp } from "webgi";
import { MaterialPresetPlugin } from "./viewer/MaterialPresetPlugin";
import { getDiamondUrl, getMaterialUrl } from "./viewer/Shared";
import Diamond from "./product/Diamond";
declare global {
  interface Window {
    webgiViewer: ViewerApp;
  }
}
export default async function show3d(id: number) {
  renderDiamonds();

  const show3dComponent = document.getElementById("canvas-div") as HTMLElement;

  const canvas = show3dComponent.querySelector(
    "#webGI-canvas"
  ) as HTMLCanvasElement;
  if (!(window as any).webgiViewer) {
    await setupViewer(canvas);

    ((window as any).webgiViewer.scene as Scene).addEventListener(
      "addSceneObject",
      () => {
        fetch(`https://traumwerkdesign.de/api/getProductConfig/${id}`)
      .then((res) => res.json())
      .then(async (data) => {
        const variants = data.data.variants[0].model_link;
        const a = data.data.variants[0].alloys[0].layer;
        const b = data.data.variants[0].alloys[0].label;
        const s=b.replace(/^\d+\s*/, '');
        ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
          a,
          getMaterialUrl(s)
        );
        const c = data.data.variants[0].stoneconfigs[0].layer;
    
        const d = data.data.variants[0].stoneconfigs[0].hash;
       
        let asa= await (await fetch(`https://traumwerkdesign.de/api/getStones/${d}`)).json();
      
        
        
      
      
       ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
          c,
          getDiamondUrl(asa.data[0].type)
          
        );
        // const e = configurations1[0].stone_configs[1].name;

        // ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
        //   e,
        //   getDiamondUrl(d)
        // );
      
        


      })
       
      }
    );
  }
fetch(`https://traumwerkdesign.de/api/getProductConfig/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const variants = data.data.variants[0].model_link;
    window.webgiViewer!.load(
         variants,
          { autoCenter: true }
        );
      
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
 

  const showCarat = document.getElementById("carat") as any;
  if (showCarat['eventListenerAdded']) {
    showCarat.removeEventListener("click", showCarat['eventHandler']);
  }
  const caratHandler = () => {
    console.log("carat is clicked");
    console.log("carat is clicked")
    document.getElementById("ProductOptions")!.innerHTML=""
    document.getElementById("ProductOptions")!.style.display = "flex";
    fetch(`https://traumwerkdesign.de/api/getProductConfig/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const variants = data.data.variants;
        variants.forEach((element: any) => {
          const a: Record<string, Alloy[]> = {};
          interface Alloy {
            label: string;
            name: string;
            layer: string;
          }
          element.alloys.forEach((alloy: Alloy) => {
            if (a[alloy.layer]) {
              a[alloy.layer].push(alloy);
            } else {
              a[alloy.layer] = [];
              a[alloy.layer].push(alloy);
            }
          });
          const products = Products(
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
      const sij = document.getElementById("ProductOptions")!;
      // document.getElementById("CloseProduct")!.style.display = "block";
      // document.getElementById("details")!.style.display = "none";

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
