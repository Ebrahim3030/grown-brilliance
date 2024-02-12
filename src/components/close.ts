export function Close() {
    let closeButton = document.createElement("img");
    closeButton.id = "CloseProduct"
    closeButton.src = "./images/Union (4).png";
    closeButton.addEventListener("click", () => {
        document.getElementById("ProductOptions")!.style.display = "none";
        document.getElementById("details")!.style.display = "none";
        document.getElementById("ProductOptions")!.innerHTML = ""
    });
    return closeButton;
}
