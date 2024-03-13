import "./button.css";
import {
  caratButtonClicked,
  metalButtonClicked,
  settingButtonClicked,
  shapeButtonClicked,
  styleButtonClicked,
  typeButtonClicked,
} from "../utils/handleClickButton";
import { refreshCategories } from "../main";

export class Button {
  data;
  category;
  buttonDOM;
  inco;
  constructor(data: any, category: string, incompatiblity: any) {
    this.data = data;
    this.category = category;
    this.buttonDOM = this.createButton();
    this.addButtonToDOM();
    this.inco = incompatiblity;
  }
  update() {
    //@ts-ignore
    if (this.isSelected()) {
        if (this.buttonDOM.classList.contains("type-option")) {
          this.buttonDOM.classList.add("selected-type-option");
          this.buttonDOM.querySelector(".type-name")!.classList.add("selected-type-name");
        } else {
          this.buttonDOM.classList.add("selected");
        }
      } else {
        if (this.buttonDOM.classList.contains("type-option")) {
          this.buttonDOM.classList.remove("selected-type-option");
          this.buttonDOM.querySelector(".type-name")!.classList.remove("selected-type-name");
        } else {
          this.buttonDOM.classList.remove("selected");
        }
      }
    // this.buttonDOM.addEventListener("mouseenter", function() {
    //     if (this.classList.contains("type-option")) {
    //         this.style.opacity = "1";
    //     }
    // });
    
    // this.buttonDOM.addEventListener("mouseleave", function() {
    //     if (this.classList.contains("type-option")) {
    //         this.style.opacity = "0.7";
    //     }
    // });
    this.buttonDOM.style.transition = "opacity 0.3s";

    if (this.isIncompatible()) {
      this.buttonDOM.classList.remove("activate-button");
      this.buttonDOM.classList.add("deactivate-button");
    } else {
      this.buttonDOM.classList.add("activate-button");
      this.buttonDOM.classList.remove("deactivate-button");
    }
  }

  isIncompatible() {
    let result = false;

    if (!this.inco) return false;

    Object.entries(window.selected).forEach(([key, value]) => {
      if (result) return;

      let a: any[] = this.inco[key as keyof typeof this.inco];

      if (a) {
        result = a.includes((value as any).name);
        if (result) return;
      }

      let b = (value as any).inco;
      if (b) {
        if (b[this.category]) {
          result = b[this.category].includes(this.data.name);
        }
      }
    });

    return result;
  }

  isSelected() {
    //@ts-ignore
    let currentSelected = window.selected[this.category]?.id;
    if (!currentSelected) {
      return;
    }
    return currentSelected === this.data.id;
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
    } else if (this.data.images) {
      img.src = this.data.images[window.selected.shape.name];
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
    window.selected[this.category] = {...window.selected[this.category],...this.data,inco: this.inco};
    refreshCategories();
    // handleIncompatiblxity(this.data);

    switch (this.category) {
      case "type":
        typeButtonClicked(this.data);
        break;
      case "style":
        styleButtonClicked(this.data);
        break;
      case "shape":
        shapeButtonClicked(this.buttonDOM, this.data);
        break;
      case "setting":
        settingButtonClicked(this.data);
        break;
      case "carat":
        caratButtonClicked(this.data);
        break;
      case "metal":
        metalButtonClicked(this.data);
        break;
      default:
        break;
    }
  }
}
