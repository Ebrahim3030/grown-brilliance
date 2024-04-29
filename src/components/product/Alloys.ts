import { getMaterialUrl, getMetalMaterialImage } from "../viewer/Shared";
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
    setAlloyStyling(firstAlloyButton);
  }
  console.log(window.selectedProducts.alloys)
  const image = getMetalMaterialImage(alloy.name) || "whitegold.png";

  const AlloysButton = document.createElement("div");
  AlloysButton.className = "alloy";
  AlloysButton.innerHTML = /*html*/ `
    <img src="./images/${image}" class="alloy-image"/>
    <div>
      ${alloy.label}
    </div>`;

  AlloysButton.addEventListener("click", () => {
    document.getElementById("checkout-metal")!.innerHTML = alloy.name;
    determinePrice(undefined, undefined, [alloy]);
    handleClickAlloy(AlloysButton, alloy.layer, alloy.name);
    removeAlloyStyling(firstAlloyButton);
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
    removeAlloyStyling(currentSelectedAlloys);
  }
  (window as any).materialPresetsPlugin.apply(
    categoryName,
    getMaterialUrl(name)
  );
  setAlloyStyling(clickedAlloy);

  currentSelectedAlloys = clickedAlloy;
}

function removeAlloyStyling(alloy: HTMLElement) {
  alloy.style.color = "#777777";
  alloy.querySelector(".alloy-image")?.classList.remove("rounded-border");
}

function setAlloyStyling(alloy: HTMLElement) {
  alloy.style.color = "black";
  alloy.querySelector(".alloy-image")!.classList.add("rounded-border");
}
