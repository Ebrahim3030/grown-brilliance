
import {ProductConfig, Stone, Variant} from '../api'


const stoneDetails = ["type", "color", "clarity", "cut", "polish", "symmetry"]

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
    const variantDaiv = document.getElementById("checkout-variant") as HTMLElement
    const metalDaiv = document.getElementById("checkout-metal") as HTMLElement
    const stoneDivs = stoneDetails.map((detail) => document.getElementById(`checkout-${detail}`) as HTMLElement)
    // const stoneDaiv = document.getElementById("checkout-type") as HTMLElement
    // const colorDaiv = document.getElementById("checkout-colour") as HTMLElement
    // const clarityDaiv = document.getElementById("checkout-clarity") as HTMLElement
    // const cutDaiv = document.getElementById("checkout-cut") as HTMLElement
    // const polishDaiv = document.getElementById("checkout-polish") as HTMLElement
    // const symmetryDaiv = document.getElementById("checkout-symmetry") as HTMLElement


    variantDaiv.innerHTML = variant.name
    metalDaiv.innerHTML = variant.alloys[0].label
    if(stones && stones.length > 0) {

        //add detials
        stoneDetails.forEach((detail, index) => {
            stoneDivs[index].innerHTML = joinStoneDetails(stones, detail as keyof Stone)
        })
        //hide empty details
        stoneDivs.forEach((div, index) => {
            if(div.innerHTML === "") {
                div.style.display = "none"
                //hide the label
                document.getElementById(`key-${stoneDetails[index]}`)!.style.display = "none"
            }else {
                div.style.display = "block"
                document.getElementById(`key-${stoneDetails[index]}`)!.style.display = "block"
            }
        })


        // stoneDaiv.innerHTML = joinStoneDetails(stones, 'type')
        // colorDaiv.innerHTML = joinStoneDetails(stones, 'color')
        // clarityDaiv.innerHTML = joinStoneDetails(stones, 'clarity')
        // cutDaiv.innerHTML = joinStoneDetails(stones, 'cut')
        // polishDaiv.innerHTML = joinStoneDetails(stones, 'polish')
        // symmetryDaiv.innerHTML = joinStoneDetails(stones, 'symmetry')
        
    }

}

function joinStoneDetails(stones: Stone[] , key: keyof Stone) {
    return stones.map(stone => stone[key] === '0' ? undefined : stone[key]).filter(Boolean).join(", ")
}

export function showCheckout() {
    const sf = document.getElementById("cart") as HTMLElement
    sf.addEventListener("click", () => {
        document.getElementById("checkout-layer")!.style.display = "flex"
        const anana = document.getElementById("checkout-close") as HTMLElement
        anana.addEventListener("click", () => {
            document.getElementById("checkout-layer")!.style.display = "none"
        })
    })
}


