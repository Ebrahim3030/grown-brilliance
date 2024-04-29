import { Checkout, showCheckout } from "./Checkout";
import { determinePrice } from "./product/Price";
import { inputSubmit } from "./product/Submit";
import show3d, { renderDiamonds } from "./show3d";
import { Product, ProductConfig } from "../api";
import RingSize from "./product/Size";
import { Close } from "./close";
import { combineDofShader } from "webgi";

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
        function populateProductDetails() {
          document.getElementById("details")!.style.display = "none";
          const alloyContainer = document.getElementById("ProductOptions")!;
          alloyContainer.innerHTML = "";

          const productDetails = document.getElementById("ProductOptions");
          if (!productDetails) return;

          for (let i = 47; i <= 60; i++) {
            const ringSizeElement = RingSize(i.toString());
            productDetails.appendChild(ringSizeElement);
          }

          productDetails.style.display = "flex";
          productDetails.appendChild(Close());
        }

        populateProductDetails();

        document.getElementById("ring-size")!.style.color = "#6A6A6A";
        document.getElementById("ring-size")!.style.textDecoration = "underline";
      });
    }
    else{
      document.getElementById("model-type")!.style.display = "none";
      window.selectedProducts.options.size=""
    }

    const variant = config.variants[0];
    const stones = [];
    const stones1 = [];

    if (variant.stoneconfigs) {
      if (variant.stoneconfigs.length === 0) {
        document.getElementById("diamond")!.style.display = "none";
      }
    }

    if (variant.stoneconfigs) {
      for (let i = 0; i < variant.stoneconfigs.length; i++) {
        const hash = variant.stoneconfigs[i].hash;
        const position = variant.stoneconfigs[i].position;
        const data2 = await window.tapi.getStones(hash);
        const stoneId = data2[0]?.id;
        if (!stoneId) {
          continue;
        }
        stones1.push({ id: stoneId, position: position });
        stones.push(data2[0]);
      }
    }

    determinePrice(option.id, variant.id, [variant.alloys[0]], stones1);

    Checkout(); // todo call this when stone change also...
    showCheckout();

    show3d(config);

    const submit = document.getElementById("submit") as HTMLElement;
    submit.addEventListener("click", () => {
      inputSubmit();
    });

    document.getElementById("canvas-div")!.style.visibility = "visible";
    console.log(window.selectedProducts.options.size)
  });

  return optionButton;
}
