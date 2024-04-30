import Products, { applyVariant } from "./product/Products";
import { setupViewer } from "./viewer/Viewer";
import { ViewerApp } from "webgi";
import Diamond from "./product/Diamond";
import { Close } from "./close";
import { ProductConfig, TraumwerkAPI } from "../api";

declare global {
  interface Window {
    tapi: TraumwerkAPI;
    webgiViewer: ViewerApp;
    stoneKind:string[];
    selecetedStoneKind:string;
    selectedProducts: {
      productId: number;
      variantId: number;
      alloys: string[];
      stones: { id: number; position: string }[];
      options:{
        size: string,
        commissionNo: any,
        comment: any
      }

    };
    selectedDivs:{
      caratDiv:any;
      alloyDiv:any;
      kindDiv:any;
      stoneDiv:any;
    };
    UI_STRINGS: {
      [key: string]: any;
    };
  }
}
window.selectedProducts = {
  productId: -1,
  variantId: -1,
  alloys: [],
  stones: [],
  options:{
    size:"",
    commissionNo:"",
    comment:""
  }

};
window.selecetedStoneKind="Natural"
window.selectedProducts.options.size=""


window.selectedDivs={
  caratDiv:null,
  alloyDiv:null,
  kindDiv:null,
  stoneDiv:null,
}
export function renderDiamonds() {
  const DiamondsContainer = document.getElementById("diamond")!;
  DiamondsContainer.addEventListener("click", () => {
    document.getElementById("details")!.style.display = "none";
    const productOptions = document.getElementById("ProductOptions")!;
    productOptions.style.display = "flex";
    productOptions.innerHTML = "";
    const diamondDiv = Diamond();
    productOptions.appendChild(diamondDiv);
  });
}

function clearScene() {
  const viewer = (window as any).webgiViewer;
  viewer!.scene.modelRoot.children.forEach((model: any) => {
    // @ts-ignore
    model?.dispose?.();
  });
  viewer?.scene.disposeSceneModels();

}

function closeButtonOnClick() {
  const show3dComponent = document.getElementById("canvas-div") as HTMLElement;
  document.getElementById("details")!.style.display = "none";
  document.getElementById("variant")!.innerHTML = "";
  document.getElementById("stones")!.innerHTML = "";
  document.getElementById("ProductOptions")!.style.display = "none";
  show3dComponent.style.visibility = "hidden";
  document.querySelector(".close-button")!.classList.add("hidden");
  document
    .getElementsByClassName("collections-header")[0]
    .classList.remove("collections-header-inner");
  clearScene();
}

export default async function show3d(config: ProductConfig) {
  const show3dComponent = document.getElementById("canvas-div") as HTMLElement;
  const closeButton = document.querySelector(
    ".close-button"
  ) as HTMLButtonElement;
  closeButton.classList.remove("hidden");
  closeButton.onclick = closeButtonOnClick;
  document.querySelector(".collections-header")!.classList.add("collections-header-inner");

  const canvas = show3dComponent.querySelector(
    "#webGI-canvas"
  ) as HTMLCanvasElement;
  if (!(window as any).webgiViewer) {
    await setupViewer(canvas);
  }

  const variant = config.variants[0];
  applyVariant(variant, config);

  window.webgiViewer.scene.activeCamera.target.set(0, 0, 0);
  window.webgiViewer.scene.activeCamera.targetUpdated();

  const showCarat = document.getElementById("carat") as any;
  if (showCarat["eventListenerAdded"]) {
    showCarat.removeEventListener("click", showCarat["eventHandler"]);
  }
  const caratHandler = () => {
    document.getElementById("details")!.style.display = "none";
    document.getElementById("ProductOptions")!.innerHTML = "";
    document.getElementById("ProductOptions")!.style.display = "flex";
    config.variants.forEach((element) => {
      const products = Products(element, config);
      console.log(products)
      console.log(window.selectedDivs.caratDiv)
      document.getElementById("ProductOptions")?.appendChild(products!);
      if (window.selectedDivs.caratDiv && products === window.selectedDivs.caratDiv) {
        products.style.fontSize="large"  
      }
    });
    document.getElementById("ProductOptions")?.appendChild(Close());
  };
  showCarat.addEventListener("click", caratHandler);
  showCarat["eventListenerAdded"] = true;
  showCarat["eventHandler"] = caratHandler;

  return show3dComponent;
}
