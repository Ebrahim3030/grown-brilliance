import { getMaterialUrl } from "../viewer/Shared";
import { determinePrice } from "./Price";

export default function Alloys(categoryName: string, label: string,name:string,id:any) {
  let image = "";
  if (label.includes("Yellow Gold")) {
    image = "yellowgold.png";
  } else if (label.includes("White Gold")) {
    image = "whitegold.png";
  } else if (label.includes("Rose Gold")) {
    image = "rosegold.png";
  }
  const cleanedLabel = label.replace(/^\d+\s*[-\s]*/, "");

  let temp = document.createElement("template");
  const html = /*html*/ `<div class="alloy">
    <img src="./${image}" class="alloy-image"/>
    <div>
      ${cleanedLabel}
    </div>
  </div>`;
  const trimmedHtml = html.trim();
  temp.innerHTML = trimmedHtml;
  const AlloysButton = temp.content.firstElementChild as HTMLElement;

  AlloysButton.addEventListener("click", () => {
    document.getElementById("checkout-metal")!.innerHTML=label
    window.selectedProducts.alloys=[name]
   
    determinePrice()

    handleClickAlloy(AlloysButton, categoryName[0], cleanedLabel);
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
