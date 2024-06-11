import { Close } from "../../utils/Close";
import VariantOption from "./VariantsOptions";

export function renderVariant(config:any){
  
    const showCarat = document.getElementById("carat") as any;
    showCarat.addEventListener("click",()=>{
      document.getElementById("details")!.style.display = "none";
      document.getElementById("ProductOptions")!.innerHTML = "";
      document.getElementById("ProductOptions")!.style.display = "flex";
      config.variants.forEach((element:any) => {
     
        const products = VariantOption(element, config);
        if(window.selectedProducts.variantId==element.id){
          products.classList.add("selected-carat")
  
        }
       
        
        document.getElementById("ProductOptions")?.appendChild(products!);
      });
      document.getElementById("ProductOptions")?.appendChild(Close());
    }) 
  }
  