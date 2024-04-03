import { handleTotalPrice } from "./handleTotalPrice";
import { getMaterialUrl } from "../components/viewer/Shared";
import { applyMaterial, loadMpdel, updateHead } from "../components/viewer/Viewer";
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
    window.selected.style.model?._modelObject.removeFromParent();
    window.selected.style.model=await loadMpdel(data.model_link);
    updateHead()
    applyMaterial("Metal 02",getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 01",getMaterialUrl(window.selected.metal.color));
    applyMaterial("/Silver-f0e1bef8-7480-40bb-a4aa-0a15c0518902","/metal/diamond-white-1.dmat");
    applyMaterial("WhiteMetal","/metal/diamond-white-1.dmat");
    applyMaterial("Gem 03","/metal/diamond-white-1.dmat");

}

export async function shapeButtonClicked(button:any,data:any){
    let spanInnerHTML = button.querySelector('span').innerHTML;
    window.selected.shape.name=spanInnerHTML;
    const c=window.categoryInstances.find((c) => c.category == "setting");
    c?.buttons.forEach(button=>{
        button.exit()
    })
    window.categoryInstances =  window.categoryInstances.filter((c) => c.category !== "setting")
    window.categoryInstances.push(new Category(datas.setting,"setting",true))

    window.selected.shape.model._modelObject.removeFromParent();
    window.selected.shape.model=await loadMpdel(data.model_link);
    updateHead()
    applyMaterial("Metal 01",getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 02",getMaterialUrl(window.selected.metal.color));
    applyMaterial("/Yellow Gold WWD-045e4ff7-a84b-40ce-802f-f7eebcfa0024","/metal/diamond-white-1.dmat");
    applyMaterial("Gem 01","/metal/diamond-white-1.dmat");
    applyMaterial("Gem 02","/metal/diamond-white-1.dmat");
    applyMaterial("/Moissanite Forever Brilliant-1c734566-2837-4bb9-a6be-875c82c8bc21","/metal/diamond-white-1.dmat")
    applyMaterial("Diamond","/metal/diamond-white-1.dmat");
    applyMaterial("default","/metal/diamond-white-1.dmat")
    
}



export async function caratButtonClicked(data:any){
    window.selected.carat.price=data.price
    handleTotalPrice()
   
}



export async function settingButtonClicked(data:any){
    window.selected.setting.price=data.price
    handleTotalPrice()
   
}



export async function metalButtonClicked(data:any){
    window.selected.metal.price=data.price
    handleTotalPrice()
    window.selected.metal.color=data.color
    applyMaterial("Metal 01",getMaterialUrl(window.selected.metal.color))
    applyMaterial("Metal 02",getMaterialUrl(window.selected.metal.color))

}





