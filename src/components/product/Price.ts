import {Alloy} from '../../api'

export async function determinePrice(product?: number, variant?: number, alloys?: Alloy[], stones?: {id: number, position: string}[]) {
    window.selectedProducts.productId = product ?? window.selectedProducts.productId
    window.selectedProducts.variantId = variant ?? window.selectedProducts.variantId
    window.selectedProducts.alloys = alloys?.map(a=>a.name) ?? window.selectedProducts.alloys
    window.selectedProducts.stones = stones ?? window.selectedProducts.stones
    const data = await window.tapi.determinePrice({
        productId: window.selectedProducts.productId,
        variantId: window.selectedProducts.variantId,
        alloys: window.selectedProducts.alloys,
        stones: window.selectedProducts.stones
    })
    const price = data.price;
    // console.log("Price:", price);
    const priceDetermine=document.getElementById("price") as HTMLElement
    priceDetermine.innerHTML= "&euro;" + price
    const totalDaiv= document.getElementById("total") as HTMLElement
    totalDaiv.innerHTML=`Total price: &euro;${price}`
}
