import { determinePrice } from "./Price";

export default function DiamondDetails(
  weight: number,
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
        <h2 style="color:#52807E">
            ${weight}
        </h2>
        <div style="display:flex; column-gap:10px">
            <div style="display:flex felx-direction:column; color:#878787;">
                <div>Colour</div>
                <div>Clarity </div>
                <div>Cut </div>
                <div>Polish </div>
                <div>Symmetry</div>
            </div>
            <div style="display:flex felx-direction:column; color:#52807E; font-family: 'Neue Haas Grotesk Display Pro', sans-serif;">
                <div>${colour} </div>
                <div>${clarity} </div>
                <div>${cut} </div>
                <div>${polish} </div>
                <div>${symmetry} </div>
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
    document.getElementById("checkout-colour")!.innerHTML = colour;
    document.getElementById("checkout-clarity")!.innerHTML = clarity;
    document.getElementById("checkout-cut")!.innerHTML = cut;
    document.getElementById("checkout-polish")!.innerHTML = polish;
    document.getElementById("checkout-symmetry")!.innerHTML = symmetry;
    determinePrice(undefined, undefined, undefined, [
      { id: id, position: position },
    ]);
  });

  const originalContent = diamondDetails.innerHTML;

  function setupEventListeners() {
    const showPictureLink = diamondDetails.querySelector("#pic") as HTMLElement;
    if (showPictureLink) {
      showPictureLink.addEventListener("click", () => {
        diamondDetails.innerHTML = `<div class="showPicture" style="display: block;">
                  <img class="CloseDetails"  src="./images/close_button.svg"/>
                  <img src="./${image}" class="detailsImage">
              </div>`;

        const closeDetails = diamondDetails.querySelector(
          ".CloseDetails"
        ) as HTMLElement;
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
