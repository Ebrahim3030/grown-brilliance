import {getMaterialUrl, getMetalMaterialImage} from "../viewer/Shared";
import { determinePrice } from "./Price";
import {Alloy} from '../../api'

const labelImageMap = {
    "Yellow Gold": "yellowgold.png",
    "White Gold": "whitegold.png",
    "Rose Gold": "rosegold.png",
}

export default function Alloys(alloy: Alloy, variantId: number, configId: number) {
  const image = getMetalMaterialImage(alloy.name) || "whitegold.png";

  const AlloysButton = document.createElement("div");
  AlloysButton.className = "alloy";
  AlloysButton.innerHTML = /*html*/ `
    <img src="./images/${image}" class="alloy-image"/>
    <div>
      ${alloy.label}
    </div>`;

  AlloysButton.addEventListener("click", () => {
    document.getElementById("checkout-metal")!.innerHTML=alloy.name
    determinePrice(undefined, undefined, [alloy])
    handleClickAlloy(AlloysButton, alloy.layer, alloy.name);
  });

  return AlloysButton;
}



let currentSelectedAlloys: HTMLElement | null = null;

function handleClickAlloy(
  clickedAlloy: HTMLElement,
  categoryName: string,
  name: string
) {
  if (currentSelectedAlloys) {
    currentSelectedAlloys.style.color = "#777777";
    currentSelectedAlloys
      .querySelector(".alloy-image")
      ?.classList.remove("rounded-border");
  }

  (window as any).materialPresetsPlugin.apply(
    categoryName,
    getMaterialUrl(name)
  );
  clickedAlloy.style.color = "black";
  clickedAlloy.querySelector(".alloy-image")!.classList.add("rounded-border");

  currentSelectedAlloys = clickedAlloy;
}
