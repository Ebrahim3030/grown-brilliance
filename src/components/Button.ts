import "./button.css";
import { caratButtonClicked, metalButtonClicked, settingButtonClicked, shapeButtonClicked, styleButtonClicked, typeButtonClicked } from "../utils/handleClickButton";


export class Button {
    
    data;
    category;
    buttonDOM;
    updateCallBack;
    constructor(data:any, category:string,updatCallBack:Function) {
      this.data = data;
      this.category = category;
      this.buttonDOM = this.createButton();
      this.addButtonToDOM();
      this.updateCallBack=updatCallBack;
    }
      update(){
        //@ts-ignore
        let currentSelected =window.selected[this.category]?.id
        if(!currentSelected){
            return;
        }
        if (currentSelected===this.data.id) {
            this.buttonDOM.style.border = '1px solid #800a0a';
        }
        else{
            this.buttonDOM.style.border = 'none';
        }
       
        }

     
    createButton() {
      let button = document.createElement("button");
      let img = document.createElement("img");
      let span = document.createElement("span");
  
      let buttonClass = `${this.category}-option`;
      let imgClass = `${this.category}-img`;
      let spanClass = `${this.category}-name`;
  
      button.classList.add(buttonClass);
      img.classList.add(imgClass);
      span.classList.add(spanClass);
  
      if (this.data.image) {
        img.src = this.data.image;
        button.appendChild(img);
      }
  
      span.textContent = this.data.name;
      button.appendChild(span);
  
      button.addEventListener("click", () => {
        this.handleClick();
      });
  
      return button;
    }
  
    addButtonToDOM() {
      const categoryDiv = document.getElementById(this.category + "-div");
      if (categoryDiv) {
        categoryDiv.appendChild(this.buttonDOM);
      } else {
        console.error("Category div not found.");
      }
    }
  
    handleClick() {
         //@ts-ignore
        window.selected[this.category].id=this.data.id
        this.updateCallBack()
      switch (this.category) {
        case "type":
          typeButtonClicked(this.buttonDOM, this.data)
          break;
        case "style":
          styleButtonClicked(this.buttonDOM, this.data);
          break;
        case "shape":
          shapeButtonClicked(this.buttonDOM, this.data);
          break;
        case "setting":
          settingButtonClicked(this.buttonDOM, this.data);
          break;
        case "carat":
          caratButtonClicked(this.buttonDOM, this.data);
          break;
        case "metal":
          metalButtonClicked(this.buttonDOM, this.data);
          break;
        default:
          break;
      }
    }
  }
