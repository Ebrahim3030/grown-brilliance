import { handleTotalPrice } from "./handleTotalPrice";
import { getMaterialUrl } from "../components/viewer/Shared";
import { applyMaterial, loadMpdel, updateHead, updateSettingHead } from "../components/viewer/Viewer";
import { Category } from "../components/Category";
import datas from  "../updated-data.json"
import { now } from "webgi";





export async function typeButtonClicked(data:any){
    const c=window.categoryInstances.find((c) => c.category == "style");
    c?.buttons.forEach(button=>{
        button.exit()
    })
    window.categoryInstances =  window.categoryInstances.filter((c) => c.category !== "style")
    window.categoryInstances.push(new Category(data.style,"style"))

}



let lastStyleTime = 0;
let currentStyle: any = datas.type[0].style[0];

export async function styleButtonClicked(data:any) {
  
    if (currentStyle === data) {
        return;
    }

    currentStyle = data;

    window.selected.style.price = data.price;
    handleTotalPrice();
    const time = now();
    lastStyleTime = time;

    const model = await loadMpdel(data.model_link);
    if (lastStyleTime !== time) {
        if (model && model._modelObject) {
            model._modelObject.removeFromParent();
        }
        return;
    }
    if (!model) {
        return;
    }
    if (window.selected.style.model && window.selected.style.model._modelObject) {
        window.selected.style.model._modelObject.removeFromParent();
    }
    window.selected.style.model = model;

    updateHead();
    applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
    applyMaterial("/Silver-f0e1bef8-7480-40bb-a4aa-0a15c0518902", "/metal/diamond-white-1.dmat");
    applyMaterial("WhiteMetal", "/metal/diamond-white-1.dmat");
    applyMaterial("Gem 03", "/metal/diamond-white-1.dmat");
    applyMaterial("Gem 01", "/metal/diamond-white-1.dmat");
    applyMaterial("Gem 02", "/metal/diamond-white-1.dmat");
}

let lastShapeTime = 0;
let currentShape:any=datas.shape[0]

export async function shapeButtonClicked(button: any, data: any) {
    
    if (currentShape === data) {
        return;
    }

    currentShape = data;

    const spanInnerHTML = button.querySelector('span').innerHTML;
    window.selected.shape.name = spanInnerHTML;
    const time = Date.now();
    lastShapeTime = time;

    const c = window.categoryInstances.find((c) => c.category == "setting");
    c?.buttons.forEach(button => {
        button.exit();
    });

    window.categoryInstances = window.categoryInstances.filter((c) => c.category !== "setting");
    window.categoryInstances.push(new Category(datas.setting, "setting", true));
    // console.log(data.model_link)
    if( window.selected.setting.model){
        window.selected.setting.model._modelObject.removeFromParent()
    }
    const model = await loadMpdel(data.model_link);
    if (lastShapeTime !== time) {
        if (model && model._modelObject) {
            model._modelObject.removeFromParent();
        }
        return;
    }
    if (!model) {
        return;
    }
    if (window.selected.shape.model && window.selected.shape.model._modelObject) {
        window.selected.shape.model._modelObject.removeFromParent();
    }
    window.selected.shape.model = model;


    applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Gem 01", "/metal/diamond-white-1.dmat");
    applyMaterial("Gem 02", "/metal/diamond-white-1.dmat");

    updateHead();
}




export async function caratButtonClicked(data:any){
    window.selected.carat.price=data.price
    handleTotalPrice()
   
}



let lastSettingTime = 0;
let currentSetting:any=datas.setting[0]

export async function settingButtonClicked(data: any) {
    
    if (currentSetting === data) {
        return;
    }

    currentSetting = data;

    window.selected.setting.price = data.price;
    handleTotalPrice();
    const time = Date.now();
    lastSettingTime = time;
    if( window.selected.shape.model){
        window.selected.shape.model._modelObject.removeFromParent()
    }
    const model = await loadMpdel(data.model_link);
    if (lastSettingTime !== time) {
        if (model && model._modelObject) {
            model._modelObject.removeFromParent();
        }
        return;
    }
    if (!model) {
        return;
    }
    if (window.selected.setting.model && window.selected.setting.model._modelObject) {
        window.selected.setting.model._modelObject.removeFromParent();
    }
    window.selected.setting.model = model;

    
    applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Gem 01", "/metal/diamond-white-1.dmat");
    applyMaterial("Gem 02", "/metal/diamond-white-1.dmat");

    updateSettingHead();
}


export async function metalButtonClicked(data:any){
    window.selected.metal.price=data.price
    handleTotalPrice()
    window.selected.metal.color=data.color
    applyMaterial("Metal 01",getMaterialUrl(window.selected.metal.color))
    applyMaterial("Metal 02",getMaterialUrl(window.selected.metal.color))

}





