import Products, { applyVariant} from "../product-components/Products";
import { setupViewer } from "../viewer/Viewer";
import { ViewerApp } from "webgi";
import { ProductConfig, TraumwerkAPI } from "../../api";
import RingSize from "../product-components/RingSize";
import DiamondKind from "../product-components/DiamondKind";
import { clearScene } from "../utils/ClearScene";
import { Close } from "../utils/close";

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
console.log

export function renderDiamondKind() {
  const DiamondsContainer = document.getElementById("diamond-kind")!;
  DiamondsContainer.addEventListener("click", () => {
    document.getElementById("details")!.style.display = "none";
    const productOptions = document.getElementById("ProductOptions")!;
    productOptions.style.display = "flex";
    productOptions.innerHTML = "";
    const diamondDiv = DiamondKind();
    productOptions.appendChild(diamondDiv);
  });
}

export function renderDiamondSize(type:string){
  const ringSizeDiv = document.getElementById("ring-size")! as HTMLElement;
  if (type == "ring") {
    window.selectedProducts.options.size="47"
    ringSizeDiv!.style.display = "block";
    ringSizeDiv.addEventListener("click", () => {
        document.getElementById("details")!.style.display = "none";
        const productDetails = document.getElementById("ProductOptions");
        if (!productDetails) return;
        productDetails.innerHTML=""
        for (let i = 47; i <= 60; i++) {
          const ringSizeElement = RingSize(i.toString());
          if (ringSizeElement.innerHTML.trim()==window.selectedProducts.options.size){
            ringSizeElement.style.color = "#6A6A6A";
            ringSizeElement.style.textDecoration = "underline";
          }
          productDetails.appendChild(ringSizeElement);
        }
        productDetails.style.display = "flex";
        productDetails.appendChild(Close());
      
     
    });
  }
  else{
    ringSizeDiv!.style.display = "none";
    window.selectedProducts.options.size=""
  }
}


export function renderProductDescription(config:any){
  const productName=document.getElementById("product-name")
  const productDescription=document.getElementById("product-description")
  productName!.innerHTML=config.name;
  productDescription!.innerHTML=config.description;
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
  showCarat.addEventListener("click",()=>{
    
    document.getElementById("details")!.style.display = "none";
    document.getElementById("ProductOptions")!.innerHTML = "";
    document.getElementById("ProductOptions")!.style.display = "flex";
    config.variants.forEach((element) => {
   
      const products = Products(element, config);
      if(window.selectedProducts.variantId==element.id){
        products.classList.add("selected-carat")

      }
     
      
      document.getElementById("ProductOptions")?.appendChild(products!);
    });
    document.getElementById("ProductOptions")?.appendChild(Close());
  }) 

  return show3dComponent;
}
