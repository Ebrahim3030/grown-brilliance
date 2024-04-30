
import {Stone, Variant} from '../api'



const stoneDetails = ["type", "color", "clarity", "cut", "polish", "symmetry","kind"]

export async function Checkout( ) {
    const variantId = window.selectedProducts.variantId;
    const config = await window.tapi.getProductConfig(window.selectedProducts.productId);
    const variant = config.variants.find((variant) => variant.id === variantId) as Variant;
    
    //get stones 
    const selectedStones = window.selectedProducts.stones;
    const stones : Stone[] = []
    if(selectedStones.length > 0) {
        for (let i = 0; i < selectedStones.length; i++) {
            const stone = selectedStones[i]
            const hash = variant.stoneconfigs!.find((stoneConfig) => stoneConfig.position === stone.position)?.hash
            if (!hash) {
                console.log("hash not found")
                continue
            }
            const stoneConfig = await window.tapi.getStones(hash)
            const stone2 = stoneConfig.find((s) => s.id === stone.id)
            if (stone2) {
                stones.push(stone2)
            }
        }
    }
    const dateDaiv = document.getElementById("checkout-date") as any
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    dateDaiv.innerHTML = `${year}-${month}-${day}`;
    const productTypeDiv = document.getElementById("checkout-product-type") as HTMLElement
    const artNoDiv = document.getElementById("checkout-article-no") as HTMLElement
    const alloyDiv = document.getElementById("checkout-alloy") as HTMLElement
    const stonesDiv1 = document.getElementById("stones-detailes1") as HTMLElement
    const stonesDiv2 = document.getElementById("stones-detailes2") as HTMLElement



    productTypeDiv.innerHTML=config.type
    artNoDiv.innerHTML=variant.art_no

    alloyDiv.innerHTML = variant.alloys[0].label
   // Check if the required elements and properties exist before setting innerHTML for stonesDiv1
if (variant.stoneconfigs && variant.stoneconfigs[0] && stones && stones[0]) {
    stonesDiv1.innerHTML = `. ${variant.stoneconfigs[0].position}: ${stones[0].type}, (${stones[0].kind}), ${variant.name}, Color ${stones[0].color}, Clarity ${stones[0].clarity}, Polish ${stones[0].polish}, Symmetry ${stones[0].symmetry}`;
  } else {
    stonesDiv1.innerHTML = "Information not available."; // Or any other placeholder text or action
  }
  
  // Check if the required elements and properties exist before setting innerHTML for stonesDiv2
  if (variant.stoneconfigs && variant.stoneconfigs.length > 1 && stones && stones.length > 1) {
    stonesDiv2.innerHTML = `. ${variant.stoneconfigs[1].position}: ${stones[1].type}, (${stones[1].kind}), ${variant.name}, Color ${stones[1].color}, Clarity ${stones[1].clarity}, Polish ${stones[1].polish}, Symmetry ${stones[1].symmetry}`;
  } else {
    stonesDiv2.innerHTML = "Information not available."; // Or any other placeholder text or action
  }





        
    }





export function showCheckout() {
    const sf = document.getElementById("cart") as HTMLElement
    sf.addEventListener("click", async () => {
        const config = await window.tapi.getProductConfig(window.selectedProducts.productId);
        const sizeDaiv = document.getElementById("checkout-size") as HTMLElement
        sizeDaiv.innerHTML=window.selectedProducts.options.size
        if (config.type!="ring"){
            sizeDaiv.style.display="none";
            document.getElementById("key-size")!.style.display="none"
        }else{
            sizeDaiv.style.display="flex";
            document.getElementById("key-size")!.style.display="flex"
        }
        document.getElementById("checkout-layer")!.style.display = "flex"
        const anana = document.getElementById("checkout-close") as HTMLElement
        anana.addEventListener("click", () => {
            document.getElementById("checkout-layer")!.style.display = "none"
        })
    })
}


