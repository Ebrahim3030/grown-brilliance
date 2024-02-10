import { determinePrice } from "./Price";

export default function DiamondDetails(
  scale: string,
  colour: string,
  clarity: string,
  cut: string,
  polish: string,
  symmetry: string,
  image: string,
  id:number,
  position:string,

) {
  let temp = document.createElement("template");
  const html = /*html*/ `<div id="diamond-details" >
      
        <h2 style="color:#52807E">
            ${scale}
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

        <h4 id="pic" style="text-decoration:underline; color:rgb(0, 56, 30); cursor:pointer">Show picture</h4>
       
    </div>`;

  html.trim();
  temp.innerHTML = html;
  const diamondDetails = temp.content.firstElementChild as HTMLElement;
  diamondDetails.addEventListener("click",()=>{
    document.getElementById("checkout-colour")!.innerHTML=colour
    document.getElementById("checkout-clarity")!.innerHTML=clarity
    document.getElementById("checkout-cut")!.innerHTML=cut
    document.getElementById("checkout-polish")!.innerHTML=polish
    document.getElementById("checkout-symmetry")!.innerHTML=symmetry
    const stones = {id: id, position: position}
    window.selectedProducts.stones=[stones]
  
    determinePrice()

  })

  const originalContent = diamondDetails.innerHTML;

  function setupEventListeners() {
    const showPictureLink = diamondDetails.querySelector("#pic") as HTMLElement;
    showPictureLink.addEventListener("click", () => {
      diamondDetails.innerHTML = `<div class="showPicture" style="display: block;">
                <img class="CloseDetails"  src="./Union (4).png"/>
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

  setupEventListeners();

  return diamondDetails;
}
