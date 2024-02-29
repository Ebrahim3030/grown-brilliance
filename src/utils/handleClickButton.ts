import { handleTotalPrice } from "./handleTotalPrice";
import { getMaterialUrl } from "../components/viewer/Shared";
import { applyMaterial, loadMpdel } from "../components/viewer/Viewer";
import { Category } from "./renderComponents";



export async function typeButtonClicked(button:any,data:any){
    document.getElementById("style-div")!.innerHTML=''
    console.log(data.styles)
    new Category(data.styles,"style")
    
 
}


export async function styleButtonClicked(button:any,data:any){
    window.selected.style.price=data.price;
    handleTotalPrice()
    window.selected.style.model._modelObject.removeFromParent();
    window.selected.style.model=await loadMpdel(data.model_link);
    applyMaterial("Shank",getMaterialUrl(window.selected.metal.color))

}

export async function shapeButtonClicked(button:any,data:any){
    window.selected.shape.model._modelObject.removeFromParent();
    window.selected.shape.model=await loadMpdel(data.model_link);
    applyMaterial("Head",getMaterialUrl(window.selected.metal.color))
    applyMaterial("Gem 01","/metal/diamond-white-1.dmat")
    applyMaterial("Gem 02","/metal/diamond-white-1.dmat")
}



export async function caratButtonClicked(button:any,data:any){
    window.selected.carat.price=data.price
    handleTotalPrice()
   
}



export async function settingButtonClicked(button:any,data:any){
    window.selected.setting.price=data.price
    handleTotalPrice()
   
}



export async function metalButtonClicked(button:any,data:any){
    window.selected.metal.price=data.price
    handleTotalPrice()
    window.selected.metal.color=data.color
    applyMaterial("Shank",getMaterialUrl(window.selected.metal.color))
    applyMaterial("Head",getMaterialUrl(window.selected.metal.color))

}





