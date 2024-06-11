import { clickedButtonAddStyle, clickedButtonRemoveStyle, getMaterialUrl, getMetalMaterialImage } from "../../viewer/Shared";
import { determinePrice } from "../../utils/Price";
import { Alloy } from "../../../api";

const allAlloyButtons: HTMLDivElement[] = []; // Array to store all alloy buttons

export default function Alloys(alloy: Alloy) {
  const image = getMetalMaterialImage(alloy.name) || "whitegold.png";

  const AlloysButton = document.createElement("div");
  AlloysButton.className = "alloy";
  AlloysButton.innerHTML = /*html*/ `
    <img src="./images/${image}" class="alloy-image"/>
    <div>
      ${alloy.label}
    </div>`;

  AlloysButton.addEventListener("click", () => {
    document.getElementById("checkout-alloy")!.innerHTML = alloy.name;
    determinePrice(undefined, undefined, [alloy]);
   
    handleClickAlloy(AlloysButton, alloy.layer, alloy.name);
  });

  allAlloyButtons.push(AlloysButton);
  return AlloysButton;
}

function handleClickAlloy(
  clickedAlloy: HTMLElement,
  categoryName: string,
  name: string
) {
  // Remove styles from all buttons before adding to the clicked one
  allAlloyButtons.forEach(button => {
    clickedButtonRemoveStyle(button, ".alloy-image");
  });

  (window as any).materialPresetsPlugin.apply(
    categoryName,
    getMaterialUrl(name)
  );

  clickedButtonAddStyle(clickedAlloy, ".alloy-image");
}
