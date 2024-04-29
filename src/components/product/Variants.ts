import Alloys from "./Alloys";
import { Close } from "../close";
import { ProductConfig, Variant } from "../../api";

export default function Variants(product: ProductConfig, variant: Variant) {
  let temp = document.createElement("template");
  const html = /*html*/ `
    <div style="cursor:pointer; margin:0 12px">
      <img src="./images/alloys.svg">
    </div>`;
  temp.innerHTML = html.trim();
  const variantButton = temp.content.firstElementChild as HTMLElement;
  const productCarat=document.getElementById("product-carat");
  productCarat!.innerHTML=variant.name
  variantButton.addEventListener("click", () => {
    document.getElementById("ProductOptions")!.style.display = "flex";
    document.getElementById("details")!.style.display = "none";
    productCarat!.innerHTML=variant.name
    renderAlloys();
    function setAlloyStyling(alloy:any) {
      alloy.style.color = "black";
      alloy.querySelector(".alloy-image").classList.add("rounded-border");
    }
    
   
    const alloys = document.querySelectorAll(".alloy");
    alloys.forEach(alloy => {
      const labelDiv = alloy.querySelector('div'); 
      console.log(labelDiv)
      console.log(window.selectedProducts.alloys[0])
      // if (labelDiv.textContent === window.selectedProducts.alloys[0]) {
      //   setAlloyStyling(alloy);
      // }
    });
  });

  function renderAlloys() {
    const alloyContainer = document.getElementById("ProductOptions")!;
    alloyContainer.innerHTML = "";

    variant.alloys.forEach((alloy) => {
      const alloyElement = Alloys(alloy);
      alloyContainer.appendChild(alloyElement);
    });

    alloyContainer.appendChild(Close());
  }

  return variantButton;
}
