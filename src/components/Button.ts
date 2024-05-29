import "./button.css";
import { diamondMaterialConfiguration, getMaterialUrl } from "../viewer/Shared";
import { applyMaterial, loadModel, updateHead } from "../viewer/Viewer";
import { Category } from "../components/Category";
import data from "../updated-data.json";
import { now } from "webgi";
import { refreshCategories } from "../utils/utulitiesFunctions";

let currentStyle: any = data.type[0].style[0];
let lastStyleTime = 0;

let currentShape: any = data.shape[0];
let lastShapeTime = 0;

let currentSetting: any = data.setting[0];
let lastSettingTime = 0;

export class Button {
  data;
  category;
  buttonDOM;
  inco;

  constructor(data: any, category: string, incompatibility: any) {
    this.inco = incompatibility;
    this.data = data;
    this.category = category;
    this.buttonDOM = this.createButton();
    this.addButtonToDOM();
    this.updateSelectedButtonStyleAndIncompatibility();
    this.updatePrice();
  }

  createButton() {
    let button = document.createElement("button");
    let img = document.createElement("img");
    let span = document.createElement("span");

    button.classList.add("button");
    img.classList.add("img");
    span.classList.add("name");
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

  isSelected() {
    //@ts-ignore
    let currentSelected = window.selected[this.category]?.id;
    if (!currentSelected) {
      return;
    }
    return currentSelected === this.data.id;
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

  updateSelectedButtonStyleAndIncompatibility() {
    if (this.isSelected()) {
      this.buttonDOM.classList.add("selected-button");
    } else {
      this.buttonDOM.classList.remove("selected-button");
    }

    if (this.isIncompatible()) {
      this.buttonDOM.classList.remove("activate-button");
      this.buttonDOM.classList.add("deactivate-button");
    } else {
      this.buttonDOM.classList.add("activate-button");
      this.buttonDOM.classList.remove("deactivate-button");
    }
  }

  updatePrice() {
    let total =
      window.selected.style.price +
      window.selected.carat.price +
      window.selected.setting.price +
      window.selected.metal.price;
    const formattedTotal = total.toLocaleString();
    document.getElementById("total")!.innerHTML = ` $${formattedTotal} `;
  }

  exit() {
    this.buttonDOM.style.animation = "fadeOut 0.5s ";
    this.buttonDOM.addEventListener("animationend", () => {
      this.buttonDOM.remove();
    });
  }

  async handleClick() {
    //@ts-ignore
    window.selected[this.category] = {...window.selected[this.category],...this.data,inco: this.inco,};

    refreshCategories();

    if (
      this.category === "style" ||
      this.category === "shape" ||
      this.category === "setting"
    ) {
      await this.updateModel();
    }

    if (this.category === "metal") {
      window.selected.metal.color = this.data.color;
      applyMaterial("Head 01", getMaterialUrl(window.selected.metal.color));
      applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
      applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));
    }

    this.updatePrice();
  }

  async updateModel() {
    const time = now();
    if (this.category === "style") {
      if (currentStyle === this.data) {
        return;
      }
      currentStyle = this.data;

      lastStyleTime = time;
      window.selected.style.price = this.data.price;
      const model = await loadModel(this.data.model_link);
      if (lastStyleTime !== time) {
        if (model && model._modelObject) {
          model._modelObject.removeFromParent();
        }
        return;
      }
      if (!model) {
        return;
      }

      if (
        window.selected.style.model &&
        window.selected.style.model._modelObject
      ) {
        window.selected.style.model._modelObject.removeFromParent();
      }
      window.selected.style.model = model;
      updateHead(window.selected.setting.model);

    } else if (this.category === "shape") {
      const settingCategory = window.categoryInstances.find(
        (c) => c.category == "setting"
      );
      settingCategory?.buttons.forEach((button) => button.exit());
      window.categoryInstances = window.categoryInstances.filter(
        (c) => c.category !== "setting"
      );
      window.categoryInstances.push(
        new Category(data.setting, "setting", false, true)
      );

      if (currentShape === this.data) {
        return;
      }
      currentShape = this.data;

      lastShapeTime = time;
      const model = await loadModel(window.selected.setting.model_links[this.data.name]);
      if (window.selected.setting.model) {
        window.selected.setting.model._modelObject.removeFromParent();
      }
      if (lastShapeTime !== time) {
        if (model && model._modelObject) {
          model._modelObject.removeFromParent();
        }
        return;
      }
      window.selected.setting.model = model;
      if (!model) {
        return;
      }
      // if (
      //   window.selected.shape.model &&
      //   window.selected.shape.model._modelObject
      // ) {
      //   window.selected.shape.model._modelObject.removeFromParent();
      // }
      // window.selected.shape.model = model;
      updateHead(window.selected.setting.model);
    } else if (this.category === "setting") {
      if (currentSetting === this.data) {
        return;
      }

      currentSetting = this.data;

      lastSettingTime = time;

      const model = await loadModel(this.data.model_links[window.selected.shape.name]);
      if (window.selected.setting.model) {
        window.selected.setting.model._modelObject.removeFromParent();
      }
      if (lastSettingTime !== time) {
        if (model && model._modelObject) {
          model._modelObject.removeFromParent();
        }
        return;
      }
      if (!model) {
        return;
      }
      if (
        window.selected.setting.model &&
        window.selected.setting.model._modelObject
      ) {
        window.selected.setting.model._modelObject.removeFromParent();
      }
      window.selected.setting.model = model;
      updateHead(window.selected.setting.model);
    }

    applyMaterial("Head 01", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
    applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));
    if(this.category === "shape"){
      diamondMaterialConfiguration(window.selected.setting.model);
    }else{
      //@ts-ignore
      diamondMaterialConfiguration(window.selected[this.category].model);
    }
  }
}
