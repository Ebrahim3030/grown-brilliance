import {showCheckout } from "../utils/Checkout";
import { inputSubmit } from "../utils/Submit";
import show3d, { renderDiamondKind, renderDiamondSize, renderProductDescription } from "./show3d";
import { Product, ProductConfig } from "../../api";
import { Slider } from "../utils/Slider";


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
    renderDiamondKind()
    renderDiamondSize(config.type)
    renderProductDescription(config)
    showCheckout();
    show3d(config);
    Slider();
    inputSubmit()
    document.getElementById("canvas-div")!.style.visibility = "visible";

  });

  return optionButton;
}
