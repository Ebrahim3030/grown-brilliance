import { MaterialPresetPlugin } from "../viewer/MaterialPresetPlugin";
import {
  clickedButtonAddStyle,
  clickedButtonRemoveStyle,
  getDiamondLabel,
  getDiamondUrl,
} from "../viewer/Shared";
import DiamondDetails from "./DiamondDetails";
import { Stone } from "../../api";
import { determinePrice } from "../utils/Price";
import { Checkout } from "../utils/Checkout";

const allStonesOptionsButtons: HTMLButtonElement[] = [];
const nameImageMap = {
  diamond: "silver.png",
  ruby: "ruby.png",
  "yellow sapphire": "yellow.png",
  emerald: "green.png",
  sapphire: "blue.png",
  cubiczirconia: "silver.png",
};

export default function StonesOptions(
  categoryName: string,
  name: keyof typeof nameImageMap,
  details: Stone[],
  position: string
) {
  // const firstStoneButton = document.querySelector(
  //     ".stones-options"
  // ) as HTMLElement;
  // if (firstStoneButton) {
  //     clickedButtonAddStyle(firstStoneButton,".stones-option-image");
  // }
  let image = nameImageMap[name] || "silver.png";
  let StonesOptions = document.createElement("button");
  StonesOptions.classList.add("stones-options");
  StonesOptions.innerHTML = /*html*/ `
    <img src="./images/${image}" class="stones-option-image"/>
    <div>
      ${getDiamondLabel(name)}
    </div>
`;

  StonesOptions.addEventListener("click", () => {
    let stones = window.selectedProducts.stones.filter(
      (stone) => stone.position !== position
    );
    stones.push({ id: details[0].id, position: position , name });

    determinePrice(undefined, undefined, undefined, stones);
    Checkout();
    handleStonesOptionsClick(StonesOptions, categoryName, name);
    renderStoneDetails(details, position , name);
    console.log()
  });
  allStonesOptionsButtons.push(StonesOptions);
  return StonesOptions;
}

function handleStonesOptionsClick(
  clickedStonesOptions: HTMLElement,
  categoryName: string,
  name: string
) {
  allStonesOptionsButtons.forEach((button) => {
    clickedButtonRemoveStyle(button, ".stones-option-image");
  });
  clickedButtonAddStyle(clickedStonesOptions, ".stones-option-image");

  ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
    categoryName,
    getDiamondUrl(name)
  );
}

function renderStoneDetails(details: Stone[], position: string , name:string) {
  const detailsContainer = document.getElementById("details")!;
  detailsContainer.innerHTML = "";
  detailsContainer.style.display = "flex";

  details.forEach((element) => {
    if (element.kind !== window.selecetedStoneKind) return;
    const detailElement = DiamondDetails(
      element.weight,
      element.kind,
      element.color,
      element.clarity,
      element.cut,
      element.polish,
      element.symmetry,
      element.image_link,
      element.id,
      position,
      name
    );
    detailsContainer.appendChild(detailElement);
    console.log(element.image_link)
  });
}
