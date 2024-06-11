import { setupViewer } from "../viewer/Viewer";
import { ViewerApp } from "webgi";
import { ProductConfig, TraumwerkAPI } from "../../api";
import { clearScene } from "./ClearScene";
import { applyVariant } from "./ApplyVariant";
import { renderDiamondKind } from "../configurator-page/diamond-kind/DimondKindOptions";
import { renderDiamondSize } from "../configurator-page/ring-size/SizeOptions";
import { showCheckout } from "../configurator-page/Checkout";
import { Slider } from "./Slider";
import {   updateInputSubmit} from "./Submit";
import { renderVariant } from "../configurator-page/variants/VariantIcon";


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
      stones: { id: number; position: string , name:string }[];
      options:{
        size: string,
        commissionNo: any,
        comment: any
      }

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
window.selecetedStoneKind="Natural";
window.selectedProducts.options.size="";






export default async function show3d(config: ProductConfig) {
  const show3dComponent = document.getElementById("canvas-div") as HTMLElement;




  const canvas = show3dComponent.querySelector(
    "#webGI-canvas"
  ) as HTMLCanvasElement;
  if (!(window as any).webgiViewer) {
    await setupViewer(canvas);
  }

  const variant = config.variants[0];

  renderVariant(config)
  applyVariant(variant, config);//this function also renders alloyas and stones
  renderDiamondKind()
  renderDiamondSize(config.type)
  renderProductDescription(config)
  ExitButton()
  showCheckout();
  Slider();
  window.webgiViewer.scene.activeCamera.target.set(0, 0, 0);
  window.webgiViewer.scene.activeCamera.targetUpdated();

  return show3dComponent;
}



export function renderProductDescription(config:any){
  const productName=document.getElementById("product-name")
  const productDescription=document.getElementById("product-description")
  productName!.innerHTML=config.name;
  productDescription!.innerHTML=config.description;
}

function ExitButton() {
  const exitButton = document.querySelector(
    ".exit-button"
  ) as HTMLButtonElement;
  exitButton.classList.remove("hidden");
  document.querySelector(".collections-header")!.classList.add("collections-header-inner");
  exitButton.addEventListener("click",()=>{
    document.querySelector(".collections-header")!.classList.remove("collections-header-inner");
    exitButton.classList.add("hidden");
    const show3dComponent = document.getElementById("canvas-div") as HTMLElement;
    document.getElementById("details")!.style.display = "none";
    document.getElementById("variant")!.innerHTML = "";
    document.getElementById("stones")!.innerHTML = "";
    document.getElementById("ProductOptions")!.style.display = "none";
    show3dComponent.style.visibility = "hidden";
    // document.querySelector(".exit-buttonn")!.classList.add("hidden");
    // document
    //   .getElementsByClassName("collections-header")[0]
    //   .classList.remove("collections-header-inner");
    clearScene();

  });
}