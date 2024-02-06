import Alloys from "./Alloys";

export default function Variants(name: any, image: any, alloys: any[]) {
  let temp = document.createElement("template");
  const html = /*html*/ `
    <div style="cursor:pointer; margin:0 12px">
      <img src="./Group.png">
    </div>`;
  temp.innerHTML = html.trim();
  const variantButton = temp.content.firstElementChild as HTMLElement;

  variantButton.addEventListener("click", () => {
    document.getElementById("ProductOptions")!.style.display = "flex";
    // document.getElementById("CloseProduct")!.style.display = "block";
    document.getElementById("details")!.style.display = "none";

    renderAlloys(name, alloys);
  });

  function renderAlloys(name: string, alloys: any[]) {
    const alloyContainer = document.getElementById("ProductOptions")!;
    alloyContainer.innerHTML = "";

    alloys.forEach((innerArray) => {
      innerArray.forEach((obj: any) => {
        const alloyElement = Alloys(name, obj.label);
        alloyContainer.appendChild(alloyElement);

      });
    });

    alloyContainer.appendChild(Close());
  }
  function applyStylesToFirstAlloysButton() {
    const firstAlloysButton = document.querySelector(".alloy") as HTMLElement;
    if (firstAlloysButton) {
        firstAlloysButton.style.color = "black";
        firstAlloysButton.querySelector(".alloy-image")?.classList.add("rounded-border");
        currentSelectedAlloys = firstAlloysButton;
    }
}
applyStylesToFirstAlloysButton();

  return variantButton;
}
export function Close() {
  let temp = document.createElement("template");
  const html = /*html*/ `
  <img id="CloseProduct"  src="./Union (4).png"/>`;
  temp.innerHTML = html.trim();
  const closeButton = temp.content.firstElementChild as HTMLElement;

  closeButton.addEventListener("click", () => {
    document.getElementById("ProductOptions")!.style.display = "none";
  });

  return closeButton;
}
