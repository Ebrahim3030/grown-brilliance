import { Close } from "../../utils/Close";
import RingSize from "./SizeIcon";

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