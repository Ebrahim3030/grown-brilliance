import { handleTotalPrice } from "./handleTotalPrice";
import { getMaterialUrl } from "../components/viewer/Shared";
import { applyMaterial, loadMpdel, updateHead, updateSettingHead } from "../components/viewer/Viewer";
import { Category } from "../components/Category";
import datas from  "../updated-data.json"





export async function typeButtonClicked(data:any){
    const c=window.categoryInstances.find((c) => c.category == "style");
    c?.buttons.forEach(button=>{
        button.exit()
    })
    window.categoryInstances =  window.categoryInstances.filter((c) => c.category !== "style")
    window.categoryInstances.push(new Category(data.style,"style"))

}


export async function styleButtonClicked(data:any){
    window.selected.style.price=data.price;
    handleTotalPrice()
    const prevModel = window.selected.style.model;
    window.selected.style.model=await loadMpdel(data.model_link);
    prevModel?._modelObject.removeFromParent();
    updateHead()
    applyMaterial("Metal 02",getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 01",getMaterialUrl(window.selected.metal.color));
    applyMaterial("/Silver-f0e1bef8-7480-40bb-a4aa-0a15c0518902","/metal/diamond-white-1.dmat");
    applyMaterial("WhiteMetal","/metal/diamond-white-1.dmat");
    applyMaterial("Gem 03","/metal/diamond-white-1.dmat");
    applyMaterial("Gem 01","/metal/diamond-white-1.dmat");
    applyMaterial("Gem 02","/metal/diamond-white-1.dmat");

}

export async function shapeButtonClicked(button:any,data:any){
    let spanInnerHTML = button.querySelector('span').innerHTML;
    window.selected.shape.name=spanInnerHTML;
    const c=window.categoryInstances.find((c) => c.category == "setting");
    c?.buttons.forEach(button=>{
        button.exit()
    })

    window.categoryInstances =  window.categoryInstances.filter((c) => c.category !== "setting")
    window.categoryInstances.push(new Category(datas.setting,"setting",true));
    const prevShapeModel = window.selected.shape.model;
    const prevSettingModel = window.selected.setting.model;
    window.selected.shape = {...window.selected.shape ,  model :await loadMpdel(data.model_link)};
    window.webgiViewer.scene.modelRoot.remove(prevShapeModel?._modelObject);
    prevSettingModel?._modelObject.removeFromParent();
    
    
    applyMaterial("Metal 01",getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 02",getMaterialUrl(window.selected.metal.color));
    applyMaterial("Gem 01","/metal/diamond-white-1.dmat");
    applyMaterial("Gem 02","/metal/diamond-white-1.dmat");
    

    updateHead() 
    
    
}



export async function caratButtonClicked(data:any){
    window.selected.carat.price=data.price
    handleTotalPrice()
   
}



export async function settingButtonClicked(data:any){
    window.selected.setting.price=data.price
    handleTotalPrice()
    const prevShapeModel = window.selected.shape.model;
    const prevSettingModel = window.selected.setting.model;
    window.selected.setting = {...window.selected.setting ,  model :await loadMpdel(data.model_link)};
    prevSettingModel?._modelObject.removeFromParent();
    prevShapeModel?._modelObject.removeFromParent();

    applyMaterial("Metal 01",getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 02",getMaterialUrl(window.selected.metal.color));
    applyMaterial("Gem 01","/metal/diamond-white-1.dmat");
    applyMaterial("Gem 02","/metal/diamond-white-1.dmat");

    
    updateSettingHead()
   
}



export async function metalButtonClicked(data:any){
    window.selected.metal.price=data.price
    handleTotalPrice()
    window.selected.metal.color=data.color
    applyMaterial("Metal 01",getMaterialUrl(window.selected.metal.color))
    applyMaterial("Metal 02",getMaterialUrl(window.selected.metal.color))

}





