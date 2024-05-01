import { Checkout, showCheckout } from "./Checkout";
import { determinePrice } from "./product/Price";
import { inputSubmit } from "./product/Submit";
import show3d, { renderDiamonds } from "./show3d";
import { Product, ProductConfig } from "../api";
import RingSize from "./product/Size";
import { Close } from "./close";


export default function Option(option: Product) {
  const optionButton = document.createElement("button");
  optionButton.classList.add("option-button");
  optionButton.innerHTML = /*html*/ `
        <img src="${option.image_link}">
        <span class="option-name">${option.name}</span>
        <span class="option-subtext">${option.description}</span>
  `;

  optionButton.addEventListener("click", async () => {

    const config = await window.tapi.getProductConfig(option.id) as ProductConfig;
    window.selectedProducts.productId = option.id;
    const type = config.type;
    renderDiamonds()

    const productName=document.getElementById("product-name")
    const productDescription=document.getElementById("product-description")
    productName!.innerHTML=config.name;
    productDescription!.innerHTML=config.description;
    


    if (type == "ring") {
      window.selectedProducts.options.size="47"
      document.getElementById("model-type")!.style.display = "block";

      const ringSizeDiv = document.getElementById("model-type")! as HTMLElement;
      ringSizeDiv.addEventListener("click", () => {
      
          document.getElementById("details")!.style.display = "none";
          const alloyContainer = document.getElementById("ProductOptions")!;
          alloyContainer.innerHTML = "";
          const productDetails = document.getElementById("ProductOptions");
          if (!productDetails) return;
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
      document.getElementById("model-type")!.style.display = "none";
      window.selectedProducts.options.size=""
    }

    const variant = config.variants[0];


    if (variant.stoneconfigs) {
      if (variant.stoneconfigs.length === 0) {
        document.getElementById("diamond")!.style.display = "none";
      }
    }


    showCheckout();

    show3d(config);

    const submit = document.getElementById("submit") as HTMLElement;
    submit.addEventListener("click", () => {
      inputSubmit();
    });

    document.getElementById("canvas-div")!.style.visibility = "visible";

  });

  return optionButton;
}
