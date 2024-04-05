import { ViewerApp } from "webgi";
import { applyMaterial, loadMpdel, setupViewer, updateHead } from "./components/viewer/Viewer";
import data from './updated-data.json';
import { handleTotalPrice } from "./utils/handleTotalPrice";
import { getMaterialUrl } from "./components/viewer/Shared";
import { Category } from "./components/Category";
import { Carat, Metal, Setting, Shape, Style, Type } from "./api";

declare global {
    interface Window {
        webgiViewer: ViewerApp;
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
        setting: firstSetting as any,
        metal: firstMetal
    };

    window.categoryInstances.push(
        new Category(data.type, "type",undefined,true),
        new Category(data.type[0].style, "style", true,true),
        new Category(data.shape, "shape", true,true),
        new Category(data.carat, "carat",undefined,true),
        new Category(data.setting, "setting", true,true),
        new Category(data.metal, "metal",undefined,true)
    );

    document.getElementById("ring-customization")!.style.visibility="visible"


    handleTotalPrice();
    
    await setupViewer();
    
    window.selected.shape.model = await loadMpdel(data.shape[0].model_link);
    window.selected.style.model = await loadMpdel(data.type[0].style[0].model_link);
   

    applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));
    applyMaterial("/Yellow Gold WWD-045e4ff7-a84b-40ce-802f-f7eebcfa0024","/metal/diamond-white-1.dmat");
    // setTimeout(updateHead,3000);
    function abcd(){
        console.log(window.selected.shape.model);    
    }
    function abcds(){
        console.log(window.selected.style.model);
        
    }
    setTimeout(abcd,100)
    setTimeout(abcds,100)
    updateHead()
    
    
})();

export function refreshCategories() {
    window.categoryInstances.forEach((c) => {
        c.update();
    });
}