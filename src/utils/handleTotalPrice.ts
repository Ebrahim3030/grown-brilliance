export function handleTotalPrice() {
       let total = window.selected.style.price +
                window.selected.carat.price +
                window.selected.setting.price +
                window.selected.metal.price;

   
    const formattedTotal = total.toLocaleString();
    document.getElementById("total")!.innerHTML = ` $${formattedTotal} `;
}