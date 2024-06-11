import {ProductConfig, Stone, Variant} from '../../api'

export async function Checkout() {
    const variantId = window.selectedProducts.variantId;
    const config = await window.tapi.getProductConfig(window.selectedProducts.productId);
    const variant = config.variants.find((variant) => variant.id === variantId) as Variant;

    // Get stones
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

    updateDate();
    updateProductDetails(config, variant);
    displayStones(stones, variant);
}

function updateDate() {
    const dateDiv = document.getElementById("checkout-date")!;
    const today = new Date();
    dateDiv.innerHTML = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}

function updateProductDetails(config: ProductConfig, variant: Variant) {
    console.log(config.type)
    if(config.type){
        document.getElementById("checkout-product-type")!.innerHTML = config.type;
    }else{
        console.log("nooooooooo")
        document.getElementById("key-product-type")!.style.display = "none"
    }
    document.getElementById("checkout-article-no")!.innerHTML = variant.name;
    document.getElementById("checkout-alloy")!.innerHTML = window.selectedProducts.alloys[0]
}

function displayStones(stones: any[], variant: Variant) {
    const stonesDetailsContainer = document.getElementById("stones-details-container");
    stonesDetailsContainer!.innerHTML = ''; // Clear previous contents

    if (stones.length === 0) {
        document.getElementById("stones-details-header")!.style.display = "none";
    } else {
        document.getElementById("stones-details-header")!.style.display = "block";
        stones.forEach((stone, index) => {
            const stoneDetailDiv = document.createElement('div');
            stoneDetailDiv.innerHTML = `● ${variant.stoneconfigs[index].position}: ${stone.type}, (${stone.kind}), ${variant.name} ${formatAttribute("Color", stone.color)} ${formatAttribute("Clarity", stone.clarity)} ${formatAttribute("Polish", stone.polish)} ${formatAttribute("Symmetry", stone.symmetry)}`;
            stonesDetailsContainer!.appendChild(stoneDetailDiv);
        });
    }
}

function formatAttribute(label: string, value: string) {
    return (value && value !== '' && value !== "0") ? `, ${label} ${value}` : '';
}



export function showCheckout() {
    const cartIcon = document.getElementById("cart") as HTMLElement
    cartIcon.addEventListener("click", async () => {
        Checkout()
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
        const checkoutClose = document.getElementById("checkout-close") as HTMLElement
        checkoutClose.addEventListener("click", () => {
            document.getElementById("checkout-layer")!.style.display = "none"
        })
    })
}


