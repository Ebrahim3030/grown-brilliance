import { MaterialPresetPlugin } from "../viewer/MaterialPresetPlugin";
import {getDiamondLabel, getDiamondUrl} from "../viewer/Shared";
import DiamondDetails from "./DiamondDetails";
import {Stone} from '../../api'

const nameImageMap = {
  "diamond": "silver.png",
  "ruby": "ruby.png",
  "yellow sapphire": "yellow.png",
  "emerald": "green.png",
  "sapphire": "blue.png",
  "cubiczirconia": "silver.png",
}

export default function StonesOptions(
  categoryName: string,
  name: keyof typeof nameImageMap,
  details: Stone[],
  position:string
) {
  let image = nameImageMap[name] || "silver.png";
  let StonesOptions = document.createElement("div");
  StonesOptions.classList.add("stones-options");
  StonesOptions.innerHTML = /*html*/ `
    <img src="./images/${image}" class="stones-option-image"/>
    <div>
      ${getDiamondLabel(name)}
    </div>
`;

  StonesOptions.addEventListener("click", () => {
    document.getElementById("checkout-stone")!.innerHTML=name

    handleStonesOptionsClick(StonesOptions, categoryName, name);
    renderStoneDetails(details,position);
  });

  return StonesOptions;
}

let currentSelectedStonesOptions: HTMLElement | null = null;

function handleStonesOptionsClick(
  clickedStonesOptions: HTMLElement,
  categoryName: string,
  name: string
) {
  if (currentSelectedStonesOptions) {
    currentSelectedStonesOptions.style.color = "#777777";
    currentSelectedStonesOptions.style.boxShadow = "none";
    currentSelectedStonesOptions
      .querySelector(".stones-option-image")
      ?.classList.remove("rounded-border");
  }

  clickedStonesOptions.style.color = "black";
  // clickedStonesOptions.style.boxShadow = "";

  ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
    categoryName,
    getDiamondUrl(name)
  );
  clickedStonesOptions
    .querySelector(".stones-option-image")
    ?.classList.add("rounded-border");

  currentSelectedStonesOptions = clickedStonesOptions;
}

function renderStoneDetails(details: Stone[],position:string) {
  const detailsContainer = document.getElementById("details")!;
  detailsContainer.innerHTML = "";
  detailsContainer.style.display = "flex";

  details.forEach((element) => {
    
      const detailElement = DiamondDetails(
        element.weight,
        element.color,
        element.clarity,
        element.cut,
        element.polish,
        element.symmetry,
        element.image_link,
        element.id,
        position
      );
      detailsContainer.appendChild(detailElement);
  });
}
