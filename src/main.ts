import { Mesh, Object3D, ViewerApp } from "webgi";
import { applyMaterial, loadMpdel, setupViewer, updateHead } from "./components/viewer/Viewer";
import data from './updated-data.json';
import { handleTotalPrice } from "./utils/handleTotalPrice";
import { getMaterialUrl } from "./components/viewer/Shared";
import { Category } from "./components/Category";
import { Carat, Metal, Setting, Shape, Style, Type } from "./api";
import { updateContainerDimensions } from "./utils/updateContainerDimensions";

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
    window.selected.style = {...window.selected.style , model : await loadMpdel(data.type[0].style[0].model_link)}
    window.selected.shape = {...window.selected.shape , model : await loadMpdel(data.shape[0].model_link)}

    let sourceMaterial = await window.webgiViewer.getManager()!.importer!.importSinglePath("/assets/center-diamond-material.dmat");

    window.selected.shape.model.traverse((object: Object3D) => {
        if (object instanceof Mesh) {
            if (object.material && object.material.isDiamondMaterial) {
                object.material.copyProps(sourceMaterial);
            }
        }
    });

    applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));


    updateHead(window.selected.shape.model);
    window.webgiViewer.enabled = true;
    
})();

export function refreshCategories() {
    window.categoryInstances.forEach((c) => {
        c.update();
    });
}
updateContainerDimensions()


function setupResizeListener() {
    const shapeScrollButton = document.getElementById("shape");
    if (!shapeScrollButton) return; 

    const leftScroll = shapeScrollButton.querySelector(".scroll-left-button") as HTMLElement;
    const rightScroll = shapeScrollButton.querySelector(".scroll-right-button")as HTMLElement;
    if (!leftScroll || !rightScroll) return;

    const updateScrollButtons = () => {
        const displayStyle = window.innerWidth >= 1150 ? "none" : "block";
        leftScroll.style.display = displayStyle;
        rightScroll.style.display = displayStyle;
    };

    window.addEventListener('resize', updateScrollButtons);
    updateScrollButtons();
}

setupResizeListener();