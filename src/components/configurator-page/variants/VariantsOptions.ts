
import { determinePrice } from "../../utils/Price";
import { ProductConfig, Variant } from "../../../api";
import { applyVariant } from "../../utils/ApplyVariant";


let allCaratButtones: HTMLButtonElement[] = [];

export default function VariantOption(variant: Variant, config: ProductConfig) {
  const caratButton = document.createElement("button");
  caratButton.className = "caratName";
  caratButton.innerText = variant.name;

  caratButton.addEventListener("click", async (): Promise<any> => {
    allCaratButtones.forEach(button=>{
      button.classList.remove("selected-carat");
    })
    caratButton.classList.add("selected-carat");
    await applyVariant(variant, config, caratButton);
    determinePrice(config.id, variant.id);
  });

  allCaratButtones.push(caratButton);
  return caratButton;
}




