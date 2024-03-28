import { Close } from '../close'

export default function Diamond(kind: string) {
  const firstDiamondButton = document.querySelector(".asd") as HTMLElement;
  if (firstDiamondButton) {
    firstDiamondButton.style.textDecoration = "underline"
  }
  let temp = document.createElement("template");
  const html = /*html*/ `<div style="display:flex; column-gap:30px;color:#52807E;
    font-family: 'Neue Haas Grotesk Display Pro', sans-serif;  justify-content: center;
    align-items: center;" class="asd">
     
     <div id="naturalOption" class="diamond-option" ${kind === 'LabGrown' ? 'style="display: none;"' : 'style="text-decoration: underline;"'}>
         Natural
     </div>
     <div id="labGrownOption" class="diamond-option" ${kind === 'Natural' ? 'style="display: none;"' : ''}>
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

  naturalOption.addEventListener("click", () => {
    naturalOption.style.textDecoration = "underline";
    labGrownOption.style.textDecoration = "none";
  });

  labGrownOption.addEventListener("click", () => {
    labGrownOption.style.textDecoration = "underline";
    naturalOption.style.textDecoration = "none";
  });

  diamondDiv.appendChild(Close());

  return diamondDiv;
}