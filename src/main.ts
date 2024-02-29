import { ViewerApp } from "webgi";
import {applyMaterial, loadMpdel, setupViewer } from "./components/viewer/Viewer";

import data from './updated-data.json';
import { handleTotalPrice } from "./utils/handleTotalPrice";
import { getMaterialUrl } from "./components/viewer/Shared";
import { Category} from "./utils/renderComponents";





declare global {
    interface Window {
     webgiViewer:ViewerApp
     imageShape:string,
     allSettingDivs: HTMLElement[],
     allShapeDivs: HTMLElement[],
     allStyleDivs: HTMLElement[],
     selected:{
        type:{id:number}
        style:{price:number,model?:any,id:number},
        shape:{model?:any,id:number},
        carat:{price:number,id:number},
        setting:{price:number,id:number},
        metal:{price:number,color:string,id:number}

    } 
    
    }
}
window.imageShape="Round"
window.allSettingDivs=[]
window.allShapeDivs=[]
window.allStyleDivs=[]

const firstStyle=data.types[0].styles[0];
const firstCarat=data.carats[0];
const firstSetting=data.settings[0];
const firstMetal=data.metals[0];
const firstShape=data.shapes[0];
window.selected={
    type:{id:0},
    style:{price:firstStyle.price,id:firstStyle.id},
    shape:{id:firstShape.id},
    carat:{price:firstCarat.price,id:firstCarat.id},
    setting:{price:firstSetting.price,id:firstSetting.id},
    metal:{price:firstMetal.price,color:firstMetal.color,id:firstMetal.id}
}






new Category(data.types,"type");

new Category(data.types[0].styles,"style",undefined,true);

new Category(data.shapes, "shape",undefined,true);

new Category(data.carats,"carat")

new Category(data.settings,"setting",undefined,true);

new Category(data.metals,"metal");


  handleTotalPrice()
  setupViewer()
 
 window.selected.style.model=await loadMpdel(data.types[0].styles[0].model_link)
 window.selected.shape.model=await loadMpdel(data.shapes[0].model_link)
 
 applyMaterial("Shank",getMaterialUrl(window.selected.metal.color))
 applyMaterial("Head",getMaterialUrl(window.selected.metal.color))
 applyMaterial("Gem 01","/metal/diamond-white-1.dmat")
 applyMaterial("Gem 02","/metal/diamond-white-1.dmat") 
 












// const firstShapeIncompatible=data.shapes[0].incompatible.settings
// handleIncompatiblity(firstShapeIncompatible,window.allSettingDivs,".setting-name")



// const firstStyleIncompatible=data.types[0].styles[0].incompatible.settings
// handleIncompatiblity(firstStyleIncompatible,window.allSettingDivs,".setting-name")



// const firstSettingIncompatibleWithStyles=data.settings[0].incompatible.styles
// handleIncompatiblity(firstSettingIncompatibleWithStyles,window.allStyleDivs,".style-name")



// const firstSettingIncompatibleWithShapes=data.settings[0].incompatible.shapes
// handleIncompatiblity(firstSettingIncompatibleWithShapes,window.allShapeDivs,".shape-name")









