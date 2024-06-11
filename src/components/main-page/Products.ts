
import show3d from "../utils/show3d";
import { Product, ProductConfig } from "../../api";



export default function ProductOption(option: Product) {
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
    show3d(config);
    document.getElementById("canvas-div")!.style.visibility = "visible";

  });

  return optionButton;
}
