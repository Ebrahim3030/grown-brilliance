import { determinePrice } from "./product/Price";
import show3d from "./show3d";

export default function Option(
  name: string,
  image: string,
  type: string,
  id: number
) {
  const optionButton = document.createElement("button");
  optionButton.classList.add("option-button");
  optionButton.innerHTML =/*html*/ `
        <img src="${image}">
        <span class="option-name">${name}</span>
        <span class="option-subtext">${type}</span>
  `;


  optionButton.addEventListener("click", () => {
   window.selectedProducts.productId=id
   fetch(`https://traumwerkdesign.de/api/getProductConfig/${id}`)
   .then((res) => res.json())
   .then( (data) => {
     const variant = data.data.variants[0]
     window.selectedProducts.variantId=variant.id;
     window.selectedProducts.alloys=[variant.alloys[0].name]
     if (variant.stoneconfigs.length>0){

        const hash=variant.stoneconfigs[0].hash;
        const position=variant.stoneconfigs[0].position;
        fetch(`https://traumwerkdesign.de/api/getStones/${hash}`)
        .then((res) => res.json())
        .then(async (data) => {
        const stoneId = data.data[0].id;
        const stones = {id: stoneId, position: position}
        window.selectedProducts.stones=[stones]
        determinePrice()

      })

     }else{

        determinePrice()
     }




   })


    show3d(id);
    document.getElementById("canvas-div")!.style.visibility = "visible";
  });

  return optionButton;
}
