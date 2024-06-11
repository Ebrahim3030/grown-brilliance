let allSizeElements:HTMLElement[]=[]
export default function RingSize(size: string) {
    let temp = document.createElement("template");
    const html = /*html*/ `
         <button id="ring-size-option" class="ring-size-option">
         ${size}
         </button>
          `;
    const trimmedHtml = html.trim();
    temp.innerHTML = trimmedHtml;
    const ringSize = temp.content.firstElementChild as HTMLElement;

    ringSize.addEventListener("click", () => {

        window.selectedProducts.options.size = size
        allSizeElements.forEach(button=>{
            button.style.color="#52807E"
            button.style.textDecoration="none"
        })
        ringSize.style.color = "#6A6A6A";
        ringSize.style.textDecoration = "underline"
    })

   allSizeElements.push(ringSize)
    return ringSize
}
