import { Checkout } from "../utils/Checkout";
import { determinePrice } from "../utils/Price";
let currentlySelected: any = null;
export default function DiamondDetails(
  weight: number,
  kind: string,
  colour: string,
  clarity: string,
  cut: string,
  polish: string,
  symmetry: string,
  image: string,
  id: number,
  position: string,
  name : string
) {
  let diamondDetails = document.createElement("div");
  diamondDetails.id = "diamond-details";
  diamondDetails.className="diamond-details"
  diamondDetails.innerHTML = /*html*/ `
        <h2 id="stone-weight">
            ${weight}
        </h2>
        <button id="kind-button">
        ${kind}
        </button>
        <div style="display:flex; column-gap:10px">
            <div style="display:flex; flex-direction:column; color:#878787;">
            ${colour !== "" && colour !== "0" ? `<div id="colour">Colour</div>` : ""}
            ${clarity !== "" && clarity !== "0" ? `<div id="clarity">Clarity</div>` : ""}
            ${cut !== "" && cut !== "0" ? `<div id="cut">Cut</div>` : ""}
            ${polish !== "" && polish !== "0" ? `<div id="polish">Polish</div>` : ""}
            ${symmetry !== "" && symmetry !== "0" ? `<div id="symmetry">Symmetry</div>` : ""}
            </div>
            <div style="display:flex; flex-direction:column; color:#52807E; font-family: 'Neue Haas Grotesk Display Pro', sans-serif;">
            ${colour !== "" && colour !== "0" ? `<div id="colour">${colour}</div>` : ""}
            ${clarity !== "" && clarity !== "0" ? `<div id="clarity">${clarity}</div>` : ""}
            ${cut !== "" && cut !== "0" ? `<div id="cut">${cut}</div>` : ""}
            ${polish !== "" && polish !== "0" ? `<div id="polish">${polish}</div>` : ""}
            ${symmetry !== "" && symmetry !== "0" ? `<div id="symmetry">${symmetry}</div>` : ""}
            </div>
        </div>
        `;

  if (image !== null) {

    diamondDetails.innerHTML += /*html*/ `
              <h4 id="pic" style="text-decoration:underline; color:rgb(0, 56, 30); cursor:pointer; margin:0; position:absolute; bottom:10px; ">Show picture</h4>
          `;
  }

  diamondDetails.addEventListener("click", () => {
    const firstDetails = document.querySelector("#diamond-details")! as HTMLElement;
    firstDetails.style.border = "2px solid #52807E";
    firstDetails.style.backgroundColor="#ffffffc2"
    if (currentlySelected) {
      currentlySelected.style.border = "2px solid #52807E";
      currentlySelected.style.backgroundColor="#ffffffc2"
    }

    currentlySelected = diamondDetails;
    diamondDetails.style.border = "3px solid #3e6b69";
    diamondDetails.style.backgroundColor="white"

    

    let stones = window.selectedProducts.stones.filter((stone) => stone.position !== position);
    stones.push({ id: id, position: position , name });



    determinePrice(undefined, undefined, undefined, stones);
    Checkout();
  });

  const firstDetails = document.querySelector("#diamond-details")! as HTMLElement;
  if (firstDetails) {
    firstDetails.style.border = "3px solid #3e6b69";
    firstDetails.style.backgroundColor="white"
  }

  const originalContent = diamondDetails.innerHTML;

  function setupEventListeners() {
    const showPictureLink = diamondDetails.querySelector("#pic") as HTMLElement;
    if (showPictureLink) {
      showPictureLink.addEventListener("click", () => {
        diamondDetails.classList.add("diamond-details-picture")
        diamondDetails.innerHTML = `<div class="showPicture">
                  <img class="close-diamond-picture"  src="./images/close_button.svg"/>
                  <img src="${image}" class="detailsImage">
              </div>`;

        const closeDetails = diamondDetails.querySelector(".close-diamond-picture") as HTMLElement;
        closeDetails.addEventListener("click", () => {
          diamondDetails.classList.remove("diamond-details-picture")
          diamondDetails.innerHTML = originalContent;
          setupEventListeners();
        });
      });
    }
  }

  setupEventListeners();

  return diamondDetails;
}
