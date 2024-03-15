import { ViewerApp } from "webgi";
import { applyMaterial, loadMpdel, setupViewer } from "./components/viewer/Viewer";
import data from './updated-data.json';
import { handleTotalPrice } from "./utils/handleTotalPrice";
import { getMaterialUrl } from "./components/viewer/Shared";
import { Category } from "./components/Category";
import { Carat, Metal, Setting, Shape, Style, Type } from "./api";

declare global {
    interface Window {
        webgiViewer: ViewerApp;
        imageShape: string;
        categoryInstances: Category[];
        selected: {
            type: Type;
            style: Style & { model: any };
            shape: Shape & { model: any };
            carat: Carat;
            setting: Setting;
            metal: Metal;
        };
    }
}

window.imageShape = "Round";
window.categoryInstances = [];

(async () => {
    const firstType = data.types[0];
    const firstStyle = data.types[0].styles[0];
    const firstCarat = data.carats[0];
    const firstSetting = data.settings[0];
    const firstMetal = data.metals[0];
    const firstShape = data.shapes[0];

    window.selected = {
        type: firstType,
        style: firstStyle as any,
        shape: firstShape as Shape & { model: any },
        carat: firstCarat,
        setting: firstSetting as any,
        metal: firstMetal
    };

    window.categoryInstances.push(
        new Category(data.types, "type"),
        new Category(data.types[0].styles, "style", true),
        new Category(data.shapes, "shape", true),
        new Category(data.carats, "carat"),
        new Category(data.settings, "setting", true),
        new Category(data.metals, "metal")
    );
    document.getElementById("ring-customization")!.style.visibility="visible"

    // refreshCategories();

    handleTotalPrice();
    setupViewer();

    window.selected.style.model = await loadMpdel(data.types[0].styles[0].model_link);
    window.selected.shape.model = await loadMpdel(data.shapes[0].model_link);

    applyMaterial("Shank", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Head", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Gem 01", "/metal/diamond-white-1.dmat");
    applyMaterial("Gem 02", "/metal/diamond-white-1.dmat");
})();

export function refreshCategories() {
    window.categoryInstances.forEach((c) => {
        c.update();
    });
}