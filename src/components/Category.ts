import "./category.css"
import { Style, Type, Shape, Setting, Carat, Metal } from '../api'; 
import { Button } from "./Button";
import incompaltibilityData from "../incompatibility.json"
import { ScrollButton } from "./scrollButton";
import { timeout } from "webgi";
import { refreshCategories } from "../main";


export class Category {
  data
  category;
  buttons: Button[];

  constructor(
    data: Type[] | Style[] | Shape[] | Setting[] | Carat[] | Metal[],
    category: string,
    allowScroll?: boolean
  ) {
    this.data = data;
    this.category = category;
    this.buttons = [];
    
    this.renderButtons();
    
    const categoryDiv = document.getElementById(this.category + "-div");
    if(categoryDiv && allowScroll){
        new ScrollButton(categoryDiv, -1);
        new ScrollButton(categoryDiv, 1);
   }
  
    this.update();
  }
 
  update() {
    this.buttons.forEach((button) => {
      button.update();
    });
}
async renderButtons() {
      const categoryDiv = document.getElementById(this.category + "-div");
    if (!categoryDiv) return;
    let btnInco : any;
    
    for(let element of this.data) {
      if(incompaltibilityData[this.category as keyof typeof incompaltibilityData]){
        btnInco = incompaltibilityData[this.category as keyof typeof incompaltibilityData].find((b) => b.id === element.id)?.incompatible
      }
      const button = new Button(
        element,
        this.category,
        btnInco
        );
        button.addButtonToDOM();
        this.buttons.push(button);
        await timeout(70)
      };
 
    }
    
}
