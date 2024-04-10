import { Checkout, showCheckout } from "./Checkout";
import { determinePrice } from "./product/Price";
import { inputSubmit } from "./product/Submit";
import show3d, { renderDiamonds } from "./show3d";
import { Product } from "../api";
import RingSize from "./product/Size";
import { Close } from "./close";

export default function Option(option: Product) {
  const optionButton = document.createElement("button");
  optionButton.classList.add("option-button");
  optionButton.innerHTML = /*html*/ `
        <img src="${option.image_link}">
        <span class="option-name">${option.name}</span>
        <span class="option-subtext">${option.description}</span>
  `;

  optionButton.addEventListener("click", async () => {
    const config = await window.tapi.getProductConfig(option.id);
    window.selectedProducts.productId = option.id;
    const type=config.type;
    if (type=="ring"){
        document.getElementById("model-type")!.style.display="block"
        
        const ringSizeDiv=document.getElementById("model-type")! as HTMLElement;
        ringSizeDiv.addEventListener("click",()=>{
            function populateProductDetails() {
         
     document.getElementById("details")!.style.display = "none";
     const alloyContainer = document.getElementById("ProductOptions")!;
      alloyContainer.innerHTML = "";

                const productDetails = document.getElementById("ProductOptions");
                if (!productDetails) return;
            
                for (let i = 47; i <= 60; i++) {
                    const ringSizeElement = RingSize(i); 
                    productDetails.appendChild(ringSizeElement);
                }
                
                
                productDetails.style.display="flex"
                productDetails.appendChild(Close())
            }
            
    
            populateProductDetails();
            // populateProductDetails().appendChild(Close)
            document.getElementById("ring-size")!.style.color="#6A6A6A";
            document.getElementById("ring-size")!.style.textDecoration="underline"
                
        })
    }
    const variant = config.variants[0];
    const stones = [];
    const stones1 = [];

    if (variant.stoneconfigs) {
      if (variant.stoneconfigs.length > 0) {
        const hash = variant.stoneconfigs![0].hash;
        const position = variant.stoneconfigs![0].position;
        const data2 = await window.tapi.getStones(hash);
        renderDiamonds();
        const stoneId = data2[0]?.id;
        stones1.push({ id: stoneId, position: position });
        stones.push(data2[0]);
      }
    } else {
      document.getElementById("diamond")!.style.display = "none";
    }

    determinePrice(option.id, variant.id, [variant.alloys[0]], stones1);

    Checkout(config, variant, stones[0]); // todo call this when stone change also...
    showCheckout();

    show3d(config);

    const submit = document.getElementById("submit") as HTMLElement;
    submit.addEventListener("click", () => {
      inputSubmit();
    });

    document.getElementById("canvas-div")!.style.visibility = "visible";
  });

  return optionButton;
}
