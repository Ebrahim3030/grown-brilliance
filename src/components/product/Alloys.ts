import { clickedButtonAddStyle, clickedButtonRemoveStyle, getMaterialUrl, getMetalMaterialImage } from "../viewer/Shared";
import { determinePrice } from "./Price";
import { Alloy } from "../../api";

const labelImageMap = {
  "Yellow Gold": "yellowgold.png",
  "White Gold": "whitegold.png",
  "Rose Gold": "rosegold.png",
};

export default function Alloys(
  alloy: Alloy,

) {
  const firstAlloyButton = document.querySelector(".alloy") as HTMLElement;
  if (firstAlloyButton) {
    clickedButtonAddStyle(firstAlloyButton,".alloy-image");
  }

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
    clickedButtonRemoveStyle(firstAlloyButton,".alloy-image");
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
    clickedButtonRemoveStyle(currentSelectedAlloys,".alloy-image");
  }
  (window as any).materialPresetsPlugin.apply(
    categoryName,
    getMaterialUrl(name)
  );
  clickedButtonAddStyle(clickedAlloy,".alloy-image");

  currentSelectedAlloys = clickedAlloy;
}

