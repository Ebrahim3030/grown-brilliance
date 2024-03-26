import StonesOptions from "./StonesOptions";
import {Close} from '../close'
import {Alloy, Stone} from '../../api'

const imagePositionMap = {
  'center': 'stone_center.svg',
  'left': 'stone_left.svg',
  'right': 'stone_right.svg',
} as any

export default function StoneConfig(name: string, stonesOptions: Stone[], position:string) {
  let temp = document.createElement("template");
  const html = /*html*/ `<div style="cursor:pointer;margin:0 12px"  >
    <img src="./images/${imagePositionMap[position] ?? 'stone_center.svg'}"/>
    </div>`;

  const trimmedHtml = html.trim();
  temp.innerHTML = trimmedHtml;
  const stonesButton = temp.content.firstElementChild as HTMLElement;

  stonesButton.addEventListener("click", () => {
    document.getElementById("ProductOptions")!.style.display = "flex";
    // document.getElementById("CloseProduct")!.style.display = "block";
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
    // const b = Object.keys(a);
    // const c = Object.values(a);

    Object.entries(a).forEach(([key, values]) => {
      alloyContainer.appendChild(StonesOptions(name, key as any, values, position));
    })
    // b.forEach((element) => {
    //   const alloyElement = StonesOptions(name, element as any, c, position);
    //   alloyContainer.appendChild(alloyElement);
    // });

    alloyContainer.appendChild(Close());
  }

  return stonesButton;
}
