import {Checkout, showCheckout} from "./Checkout";
import {determinePrice} from "./product/Price";
import {placeOrder} from "./product/Submit";
import show3d from "./show3d";
import {API_DATA} from '../API_DATA'
import {Product} from '../api'

export default function Option(option: Product) {
    const optionButton = document.createElement("button");
    optionButton.classList.add("option-button");
    optionButton.innerHTML =/*html*/ `
        <img src="${option.image_link}">
        <span class="option-name">${option.name}</span>
        <span class="option-subtext">${option.description}</span>
  `;

    optionButton.addEventListener("click", async () => {
        const config = await window.tapi.getProductConfig(option.id)

        window.selectedProducts.productId = option.id
        const variant = config.variants[0]
        const stones = []
        const stones1 = []
        if (variant.stoneconfigs.length > 0) {
            const hash = variant.stoneconfigs[0].hash;
            const position = variant.stoneconfigs[0].position;
            const data2 = await window.tapi.getStones(hash)
            const stoneId = data2[0]?.id;
            stones1.push({id: stoneId, position: position})
            stones.push(data2[0])
        }
        determinePrice(option.id, variant.id, [variant.alloys[0]], stones1)

        Checkout(config, variant, stones[0]) // todo call this when stone change also...
        showCheckout()

        show3d(config);

        const submit = document.getElementById("submit") as HTMLElement
        submit.addEventListener("click", () => {
            placeOrder()
            document.getElementById("checkout-layer")!.style.display = "none"
        })

        document.getElementById("canvas-div")!.style.visibility = "visible";
    });

    return optionButton;
}
