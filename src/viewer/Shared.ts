import { Mesh, Object3D } from "webgi";
import { applyMaterial } from "../viewer/Viewer";

export function getMaterialUrl(name: string) {
  switch (name) {
    case "White Gold":
      return "/metal/White.pmat";
    case "Yellow Gold":
      return "/metal/Yellow.pmat";
    case "Rose Gold":
      return "/metal/Rose.pmat";
  }

  return "";
}

//Applying the requirde diamond material props to the model diamond
export async function diamondMaterialConfiguration(model: any) {
  window.sourceMaterial = await window.webgiViewer
    .getManager()!
    .importer!.importSinglePath("/assets/diamond-material.dmat");
  model.traverse((object: Object3D) => {
    if (object instanceof Mesh && object.material) {
      if (object.material.isDiamondMaterial) {
        object.material.copyProps(window.sourceMaterial);
      } else if (
        object.material.name === "Gem 01" ||
        object.material.name === "Gem 02" ||
        object.material.name === "Gem 03" ||
        object.material.name == "WhiteMetal" ||
        object.material.name === "/Silver-f0e1bef8-7480-40bb-a4aa-0a15c0518902"
      ) {
        applyMaterial(object.material.name, "/assets/diamond-material.dmat");
      }
    }
  });
}
