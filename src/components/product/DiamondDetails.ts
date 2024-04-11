import { Checkout } from "../Checkout";
import { determinePrice } from "./Price";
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
  position: string
) {
  let diamondDetails = document.createElement("div");
  diamondDetails.id = "diamond-details";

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
    diamondDetails.style.height = "210px";
    diamondDetails.innerHTML += /*html*/ `
              <h4 id="pic" style="text-decoration:underline; color:rgb(0, 56, 30); cursor:pointer">Show picture</h4>
          `;
  }

  diamondDetails.addEventListener("click", () => {
    const firstDetails = document.querySelector("#diamond-details")! as HTMLElement;
    firstDetails.style.border = "2px solid #52807E";
    if (currentlySelected) {
      currentlySelected.style.border = "2px solid #52807E";
    }

    currentlySelected = diamondDetails;
    diamondDetails.style.border = "3px solid #3e6b69";

    // document.getElementById("checkout-colour")!.innerHTML = colour;
    // document.getElementById("checkout-clarity")!.innerHTML = clarity;
    // document.getElementById("checkout-cut")!.innerHTML = cut;
    // document.getElementById("checkout-polish")!.innerHTML = polish;
    // document.getElementById("checkout-symmetry")!.innerHTML = symmetry;

    let stones = window.selectedProducts.stones.filter((stone) => stone.position !== position);
    stones.push({ id: id, position: position });
    // console.log(stones);


    determinePrice(undefined, undefined, undefined, stones);
    Checkout();
  });

  const firstDetails = document.querySelector("#diamond-details")! as HTMLElement;
  if (firstDetails) {
    firstDetails.style.border = "3px solid #3e6b69";
  }

  const originalContent = diamondDetails.innerHTML;

  function setupEventListeners() {
    const showPictureLink = diamondDetails.querySelector("#pic") as HTMLElement;
    if (showPictureLink) {
      showPictureLink.addEventListener("click", () => {
        diamondDetails.innerHTML = `<div class="showPicture" style="display: block;">
                  <img class="CloseDetails"  src="./images/close_button.svg"/>
                  <img src="./${image}" class="detailsImage">
              </div>`;

        const closeDetails = diamondDetails.querySelector(".CloseDetails") as HTMLElement;
        closeDetails.addEventListener("click", () => {
          diamondDetails.innerHTML = originalContent;
          setupEventListeners();
        });
      });
    }
  }

  setupEventListeners();

  return diamondDetails;
}
// export function checkDetails( weight: number,
//   kind:string,
//   colour: string,
//   clarity: string,
//   cut: string,
//   polish: string,
//   symmetry: string,
//   image: string,
//   id: number,
//   position: string){
//   if (colour == "" || colour == "0") {
//     document.getElementById("colour")!.style.display = "none";
// } else {
//     document.getElementById("colour")!.style.display = "block";
// }

// if (clarity == "" || clarity == "0") {
//     document.getElementById("clarity")!.style.display = "none";
// } else {
//     document.getElementById("clarity")!.style.display = "block";
// }

// if (cut == "" || cut == "0") {
//     document.getElementById("cut")!.style.display = "none";
// } else {
//     document.getElementById("cut")!.style.display = "block";
// }

// if (polish == "" || polish == "0") {
//     document.getElementById("polish")!.style.display = "none";
// } else {
//     document.getElementById("polish")!.style.display = "block";
// }

// if (symmetry == "" || symmetry == "0") {
//     document.getElementById("symmetry")!.style.display = "none";
// } else {
//     document.getElementById("symmetry")!.style.display = "block";
// }

// }
