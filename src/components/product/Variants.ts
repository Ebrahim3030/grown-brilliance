import Alloys from "./Alloys";
import {Close} from '../close'
import {ProductConfig, Variant} from '../../api'

export default function Variants(product: ProductConfig, variant: Variant) {
    let temp = document.createElement("template");
    const html = /*html*/ `
    <div style="cursor:pointer; margin:0 12px">
      <img src="./images/alloys.svg">
    </div>`;
    temp.innerHTML = html.trim();
    const variantButton = temp.content.firstElementChild as HTMLElement;

    variantButton.addEventListener("click", () => {
        
        document.getElementById("ProductOptions")!.style.display = "flex";
        // document.getElementById("CloseProduct")!.style.display = "block";
        document.getElementById("details")!.style.display = "none";

        renderAlloys();
    });

    function renderAlloys() {
        const alloyContainer = document.getElementById("ProductOptions")!;
        alloyContainer.innerHTML = "";

        variant.alloys.forEach((alloy) => {
            const alloyElement = Alloys(alloy,variant.id,product.id);
            alloyContainer.appendChild(alloyElement);
        });

        alloyContainer.appendChild(Close());
    }


    return variantButton;
}
