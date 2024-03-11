import "./category.css"
import { Style, Type, Shape, Setting, Carat, Metal } from '../api'; 
import { Button } from "./Button";
import { ScrollButton } from "./ScrollButton";
import incompaltibilityData from "../incompatibility.json"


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
renderButtons() {
      const categoryDiv = document.getElementById(this.category + "-div");
    if (!categoryDiv) return;
    let btnInco : any;
    
    this.data.forEach((element: any) => {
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
    });

  }

}
