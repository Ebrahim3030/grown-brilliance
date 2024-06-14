import { Mesh, Object3D } from "webgi";
import { applyMaterial } from "../viewer/Viewer";

export function getMaterialUrl(name: string) {
  switch (name) {
    case "White Gold":
      return "/assets/metal/White.pmat";
    case "Yellow Gold":
      return "/assets/metal/Yellow.pmat";
    case "Rose Gold":
      return "/assets/metal/Rose.pmat";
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
        // console.log(object.material)
        // console.log(model)
        // object.geometry.computeVertexNormals()
        object.material.copyProps(window.sourceMaterial)
      }
    }
  });
}
