import {API_DATA} from '../API_DATA'
import {ProductConfig, Stone, Variant} from '../api'

export function Checkout(config: ProductConfig, variant: Variant, stone: Stone) {
    const dateDaiv = document.getElementById("checkout-date") as any
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    dateDaiv.innerHTML = `${year}-${month}-${day}`;
    const variantDaiv = document.getElementById("checkout-variant") as HTMLElement
    const metalDaiv = document.getElementById("checkout-metal") as HTMLElement
    const stoneDaiv = document.getElementById("checkout-stone") as HTMLElement
    const colorDaiv = document.getElementById("checkout-colour") as HTMLElement
    const clarityDaiv = document.getElementById("checkout-clarity") as HTMLElement
    const cutDaiv = document.getElementById("checkout-cut") as HTMLElement
    const polishDaiv = document.getElementById("checkout-polish") as HTMLElement
    const symmetryDaiv = document.getElementById("checkout-symmetry") as HTMLElement

    variantDaiv.innerHTML = variant.name
    metalDaiv.innerHTML = variant.alloys[0].label
    if(stone) {
        stoneDaiv.innerHTML = stone.type;
        colorDaiv.innerHTML = stone.color;
        clarityDaiv.innerHTML = stone.clarity;
        cutDaiv.innerHTML = stone.cut;
        polishDaiv.innerHTML = stone.polish;
        symmetryDaiv.innerHTML = stone.symmetry
    }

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


