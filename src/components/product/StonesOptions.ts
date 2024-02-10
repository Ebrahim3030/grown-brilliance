import { MaterialPresetPlugin } from "../viewer/MaterialPresetPlugin";
import { getDiamondUrl } from "../viewer/Shared";
import DiamondDetails from "./DiamondDetails";

export default function StonesOptiones(
  categoryName: string,
  name: string,
  details: any[],
  position:string
) {
  let image = "";
  if (name == "diamond") {
    image = "silver.png";
  } else if (name == "ruby") {
    image = "ruby.png";
  } else if (name == "yellow sapphire") {
    image = "yellow.png";
  } else if (name == "emerland") {
    image = "green.png";
  } else if (name == "sapphire") {
    image = "blue.png";
  } else {
    image = "silver.png";
  }
  let temp = document.createElement("template");
  const html = /*html*/ `<div class="stones-options" >
    
    <img src="./${image}" class="stones-option-image"/>
    <div>
      ${name}
    </div>
  </div>`;
  const trimmedHtml = html.trim();
  temp.innerHTML = trimmedHtml;
  const StonesOptiones = temp.content.firstElementChild as HTMLElement;

  StonesOptiones.addEventListener("click", () => {
    document.getElementById("checkout-stone")!.innerHTML=name

    handleStonesOptionesClick(StonesOptiones, categoryName, name);
    renderStoneDetails(details,position);
  });

  return StonesOptiones;
}

let currentSelectedStonesOptiones: HTMLElement | null = null;

function handleStonesOptionesClick(
  clickedStonesOptiones: HTMLElement,
  categoryName: string,
  name: string
) {
  if (currentSelectedStonesOptiones) {
    currentSelectedStonesOptiones.style.color = "#777777";
    currentSelectedStonesOptiones.style.boxShadow = "none";
    currentSelectedStonesOptiones
      .querySelector(".stones-option-image")
      ?.classList.remove("rounded-border");
  }

  clickedStonesOptiones.style.color = "black";
  clickedStonesOptiones.style.boxShadow = "your-shadow-style";

  ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
    categoryName,
    getDiamondUrl(name)
  );
  clickedStonesOptiones
    .querySelector(".stones-option-image")
    ?.classList.add("rounded-border");

  currentSelectedStonesOptiones = clickedStonesOptiones;
}

function renderStoneDetails(details: any[],position:string) {
  const detailsContainer = document.getElementById("details")!;
  detailsContainer.innerHTML = "";
  detailsContainer.style.display = "flex";

  details.forEach((innerDetail) => {
    innerDetail.forEach((element: any,id:any) => {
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
  });
}
