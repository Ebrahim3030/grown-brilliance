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
    window.selectedDivs.variantDiv=variantButton
    document.getElementById("ProductOptions")!.style.display = "flex";
    document.getElementById("details")!.style.display = "none";
    productCarat!.innerHTML=variant.name
    renderAlloys();
   
   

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
