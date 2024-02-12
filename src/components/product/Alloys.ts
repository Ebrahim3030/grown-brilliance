import { getMaterialUrl } from "../viewer/Shared";
import { determinePrice } from "./Price";
import {Alloy} from '../../api'

const labelImageMap = {
    "Yellow Gold": "yellowgold.png",
    "White Gold": "whitegold.png",
    "Rose Gold": "rosegold.png",
}

export default function Alloys(alloy: Alloy, variantId: number, configId: number) {
  const image = Object.entries(labelImageMap).find(([key]) => alloy.label.includes(key))?.[1] || "whitegold.png";
  const cleanedLabel = alloy.label.replace(/^\d+\s*[-\s]*/, "");

  const AlloysButton = document.createElement("div");
  AlloysButton.className = "alloy";
  AlloysButton.innerHTML = /*html*/ `
    <img src="./images/${image}" class="alloy-image"/>
    <div>
      ${cleanedLabel}
    </div>`;

  AlloysButton.addEventListener("click", () => {
    document.getElementById("checkout-metal")!.innerHTML=alloy.label
    determinePrice(undefined, undefined, [alloy])
    handleClickAlloy(AlloysButton, alloy.layer, cleanedLabel);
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
