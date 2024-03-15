import { handleTotalPrice } from "./handleTotalPrice";
import { getMaterialUrl } from "../components/viewer/Shared";
import { applyMaterial, loadMpdel } from "../components/viewer/Viewer";
import { Category } from "../components/Category";
import datas from  "../updated-data.json"
import { timeout } from "webgi";



export async function typeButtonClicked(data:any){
    // document.getElementById("style-div")!.innerHTML=''
    const c=window.categoryInstances.find((c) => c.category == "style");
    c?.buttons.forEach(button=>{
        button.exit()
    })
    window.categoryInstances =  window.categoryInstances.filter((c) => c.category !== "style")
    // await timeout(500)
    
    window.categoryInstances.push(new Category(data.styles,"style"))

}


export async function styleButtonClicked(data:any){
    window.selected.style.price=data.price;
    handleTotalPrice()
    window.selected.style.model?._modelObject.removeFromParent();
    window.selected.style.model=await loadMpdel(data.model_link);
    applyMaterial("Shank",getMaterialUrl(window.selected.metal.color))

}

export async function shapeButtonClicked(button:any,data:any){
    let spanInnerHTML = button.querySelector('span').innerHTML;
    window.selected.shape.name=spanInnerHTML;
    // document.getElementById("setting-div")!.innerHTML=""
    const c=window.categoryInstances.find((c) => c.category == "setting");
    c?.buttons.forEach(button=>{
        button.exit()
    })
    window.categoryInstances =  window.categoryInstances.filter((c) => c.category !== "setting")
    window.categoryInstances.push(new Category(datas.settings,"setting",true))

    window.selected.shape.model._modelObject.removeFromParent();
    window.selected.shape.model=await loadMpdel(data.model_link);
    applyMaterial("Head",getMaterialUrl(window.selected.metal.color))
    applyMaterial("Gem 01","/metal/diamond-white-1.dmat")
    applyMaterial("Gem 02","/metal/diamond-white-1.dmat")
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
    applyMaterial("Shank",getMaterialUrl(window.selected.metal.color))
    applyMaterial("Head",getMaterialUrl(window.selected.metal.color))

}





