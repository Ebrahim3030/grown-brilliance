import { Close } from "../close";

let currentlySelected:any = null;
export default function RingSize(size:string) {
    let temp = document.createElement("template");
    const html = /*html*/ `
         <button id="ring-size">
         ${size}
         </button>
          `;
          const trimmedHtml = html.trim();
          temp.innerHTML = trimmedHtml;
          const ringSize = temp.content.firstElementChild as HTMLElement;
          
          ringSize.addEventListener("click",()=>{
            
            document.getElementById("ring-size")!.style.color="#52807E"
            document.getElementById("ring-size")!.style.textDecoration="none"
              window.selectedProducts.options.size=size
        if (currentlySelected) {
            currentlySelected.style.color="#52807E"
            currentlySelected.style.textDecoration="none"
        }
        
        
        currentlySelected = ringSize
        ringSize.style.color = "#6A6A6A";
        ringSize.style.textDecoration="underline"
     })     

  
     return ringSize
    }