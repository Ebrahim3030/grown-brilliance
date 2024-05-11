export function Close() {
    let closeButton = document.createElement("img");
    closeButton.id = "close-product"
    closeButton.src = "./images/close_button.svg";
    closeButton.addEventListener("click", () => {
        document.getElementById("ProductOptions")!.style.display = "none";
        document.getElementById("details")!.style.display = "none";
        document.getElementById("ProductOptions")!.innerHTML = ""
 
    });
    return closeButton;
}