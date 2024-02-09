import StonesOptions from "./StonesOptions";

export default function StoneConfig(name: string, stonesOptions: any[],position:string) {
  let temp = document.createElement("template");
  const html = /*html*/ `<div style="cursor:pointer;margin:0 12px"  >
    
    <img src="./Union (2).png"/>
    
    
     
        
    </div>`;
  const trimmedHtml = html.trim();
  temp.innerHTML = trimmedHtml;
  const stonesButton = temp.content.firstElementChild as HTMLElement;

  stonesButton.addEventListener("click", () => {
    document.getElementById("ProductOptions")!.style.display = "flex";
    // document.getElementById("CloseProduct")!.style.display = "block";
    document.getElementById("details")!.style.display = "none";

    renderStonesOptions(name, stonesOptions);
  });

  function renderStonesOptions(name: string, alloys: any[]) {
    const alloyContainer = document.getElementById("ProductOptions")!;
    alloyContainer.innerHTML = "";

    const a: Record<string, Alloy[]> = {};
    interface Alloy {
      type: string;
    }
    alloys.forEach((alloy: Alloy) => {
      if (a[alloy.type]) {
        a[alloy.type].push(alloy);
      } else {
        a[alloy.type] = [];
        a[alloy.type].push(alloy);
      }
    });
    const b = Object.keys(a);
    const c = Object.values(a);

    b.forEach((element) => {
      const alloyElement = StonesOptions(name, element, c, position);
      alloyContainer.appendChild(alloyElement);
    });

    alloyContainer.appendChild(Close());
  }

  return stonesButton;
}
export function Close() {
  let temp = document.createElement("template");
  const html = /*html*/ `
  <img id="CloseProduct"  src="./Union (4).png"/>`;
  temp.innerHTML = html.trim();
  const closeButton = temp.content.firstElementChild as HTMLElement;

  closeButton.addEventListener("click", () => {
    document.getElementById("ProductOptions")!.style.display = "none";
    document.getElementById("details")!.style.display = "none";
  });

  return closeButton;
}
