import { Stone } from "../../../api";
import { Close } from "../../utils/Close";
import { clickedButtonAddStyle } from "../../viewer/Shared";
import StonesOptions from "./StonesOptions";


const imagePositionMap = {
  'center': 'stone_center.svg',
  'left': 'stone_left.svg',
  'right': 'stone_right.svg',
} as any

export default function StoneIcon(name: string, stonesOptions: Stone[], position:string) {
  let temp = document.createElement("template");
  const html = /*html*/ `<div style="cursor:pointer;margin:0 12px"  >
    <img src="./images/${imagePositionMap[position] ?? 'stone_center.svg'}"/>
    </div>`;

  const trimmedHtml = html.trim();
  temp.innerHTML = trimmedHtml;
  const stonesButton = temp.content.firstElementChild as HTMLElement;

  stonesButton.addEventListener("click", () => {
    document.getElementById("ProductOptions")!.style.display = "flex";
    document.getElementById("details")!.style.display = "none";

    renderStonesOptions();
  });

  function renderStonesOptions() {
    const alloyContainer = document.getElementById("ProductOptions")!;
    alloyContainer.innerHTML = "";

    const a: Record<string, Stone[]> = {};
    stonesOptions.forEach(stone => {
      
      if (!a[stone.type]) a[stone.type] = [];
      a[stone.type].push(stone);
    });


    Object.entries(a).forEach(([key, values]) => {
      const selectedKinds = values.filter(value=>value.kind==window.selecetedStoneKind)
      if(selectedKinds.length==0) return;
      const stoneElement=StonesOptions(name, key as any, selectedKinds, position)
      alloyContainer.appendChild(stoneElement);
      let selected = window.selectedProducts.stones.find((s)=> s.name === key)
      if(selected){
        clickedButtonAddStyle(stoneElement,".stones-option-image")
      }
    
    })


    alloyContainer.appendChild(Close());
  }

  return stonesButton;
}
