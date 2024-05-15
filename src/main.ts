import {ViewerApp } from "webgi";
import { applyMaterial, loadModel, setupViewer, updateHead } from "./components/viewer/Viewer";
import data from './updated-data.json';
import { handleTotalPrice } from "./utils/handleTotalPrice";
import { getMaterialUrl } from "./components/viewer/Shared";
import { Category } from "./components/Category";
import { Carat, Metal, Setting, Shape, Style, Type } from "./api";
import { updateContainerDimensions, updateScrollButtonVisibility} from "./utils/handleWindowResizing";
import { diamondMaterialConfiguration } from "./utils/handleDiamondConfiguration";

declare global {
    interface Window {
        webgiViewer: ViewerApp;
        categoryInstances: Category[];
        selected: {
            type: Type;
            style: Style & { model: any };
            shape: Shape & { model: any };
            carat: Carat;
            setting: Setting & { model: any };
            metal: Metal;
        };
        sourceMaterial: any;
    }
}

window.categoryInstances = [];

(async () => {
    const firstType = data.type[0];
    const firstStyle = data.type[0].style[0];
    const firstCarat = data.carat[0];
    const firstSetting = data.setting[0];
    const firstMetal = data.metal[0];
    const firstShape = data.shape[0];

    window.selected = {
        type: firstType,
        style: firstStyle as Style & { model: any },
        shape: firstShape as Shape & { model: any },
        carat: firstCarat,
        setting: firstSetting as any & { model: any },
        metal: firstMetal
    };
 

    window.categoryInstances.push(
        // new Category(data.type, "type", undefined, true),
        new Category(data.type[0].style, "style", true, true),
        new Category(data.shape, "shape", true, true),
        new Category(data.carat, "carat", false, true),
        new Category(data.setting, "setting", false, true),
        new Category(data.metal, "metal", false, true)
    );

    document.getElementById("ring-customization")!.style.visibility = "visible";

    handleTotalPrice();
    await setupViewer();
    
    window.webgiViewer.enabled = false;

    window.selected.style = {...window.selected.style , model : await loadModel(data.type[0].style[0].model_link)}
    window.selected.shape = {...window.selected.shape , model : await loadModel(data.shape[0].model_link)};
    diamondMaterialConfiguration(window.selected.shape.model)
    
    applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));
    
    
    updateHead(window.selected.shape.model);
    // window.webgiViewer.scene.modelRoot.scale.setScalar(0.1)

    window.webgiViewer.enabled = true; 
    
})();

export function refreshCategories() {
    window.categoryInstances.forEach((c) => {
        c.update();
    });
}


updateContainerDimensions()
updateScrollButtonVisibility();



