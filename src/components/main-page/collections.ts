
import { Collection, Product } from "../../api";
import ProductOption from "./Products";

export default function Collections(collection: Collection) {
  let collectionElement = document.createElement("button");
  collectionElement.classList.add("collection-button");
  collectionElement.innerHTML = /*html*/ `
          <img src="${collection.image_link}">
          <span class="collection-name">${collection.name}</span>
  `;

  collectionElement.addEventListener("click", () => {
    const allCollectionElements =
      document.querySelectorAll(".collection-button");
    allCollectionElements.forEach((element) => {
      element.classList.remove("clicked");
    });
    renderOptions(collection.products);
    collectionElement.classList.add("clicked");
  });

  return collectionElement;
}

function renderOptions(products: Record<string, Product>) {
  const optionsContainer = document.getElementById("options")!;
  optionsContainer.innerHTML = "";
  Object.values(products).forEach((option) => {
    const optionElement = ProductOption(option);
    optionsContainer.appendChild(optionElement);
  });
}
