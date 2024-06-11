import { Close } from "../../utils/Close";


export default function DiamondKind() {
  let temp = document.createElement("template");
  const html = /*html*/ `<div style="display:flex; column-gap:30px;color:#52807E;
    font-family: 'Neue Haas Grotesk Display Pro', sans-serif;  justify-content: center;
    align-items: center;">
     
     <div id="naturalOption" class="diamond-option" >
         Natural
     </div>
     <div id="labGrownOption" class="diamond-option">
         Lab-Grown
     </div>
    
    </div>`;
  const trimmedHtml = html.trim();
  temp.innerHTML = trimmedHtml;
  const diamondDiv = temp.content.firstElementChild as HTMLElement;


  const naturalOption = diamondDiv.querySelector(
    "#naturalOption"
  ) as HTMLElement;
  const labGrownOption = diamondDiv.querySelector(
    "#labGrownOption"
  ) as HTMLElement;
  if(window.selecetedStoneKind === 'Natural') naturalOption.style.textDecoration='underline'
  else if(window.selecetedStoneKind === 'Lab') labGrownOption.style.textDecoration='underline'
  else {
    window.selecetedStoneKind="Natural"
    naturalOption.style.textDecoration='underline'
  }

  naturalOption.addEventListener("click", () => {
    window.selecetedStoneKind="Natural"
    naturalOption.style.textDecoration = "underline";
    labGrownOption.style.textDecoration = "none";
  });

  labGrownOption.addEventListener("click", () => {
    window.selecetedStoneKind="Lab"
    labGrownOption.style.textDecoration = "underline";
    naturalOption.style.textDecoration = "none";
  });
  diamondDiv.appendChild(Close());

  return diamondDiv;
}
