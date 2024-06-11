import DiamondKind from "./DiamondKindIcon";

export function renderDiamondKind() {
    const DiamondsContainer = document.getElementById("diamond-kind")!;
    DiamondsContainer.addEventListener("click", () => {
      document.getElementById("details")!.style.display = "none";
      const productOptions = document.getElementById("ProductOptions")!;
      productOptions.style.display = "flex";
      productOptions.innerHTML = "";
      const diamondDiv = DiamondKind();
      productOptions.appendChild(diamondDiv);
    });
  }
  