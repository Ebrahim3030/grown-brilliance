import { handleTotalPrice } from "./handleTotalPrice";
import { getMaterialUrl } from "../components/viewer/Shared";
import {
  applyMaterial,
  loadModel,
  updateHead,
} from "../components/viewer/Viewer";
import { Category } from "../components/Category";
import datas from "../updated-data.json";
import { now } from "webgi";
import { diamondMaterialConfiguration } from "./handleDiamondConfiguration";


let lastStyleTime = 0;
let currentStyle: any = datas.type[0].style[0];

export async function styleButtonClicked(data: any) {
  if (currentStyle === data) {
    return;
  }

  currentStyle = data;

  window.selected.style.price = data.price;
  handleTotalPrice();
  const time = now();
  lastStyleTime = time;

  const model = await loadModel(data.model_link);
  if (lastStyleTime !== time) {
    if (model && model._modelObject) {
      model._modelObject.removeFromParent();
    }
    return;
  }
  if (!model) {
    return;
  }
  if (window.selected.style.model && window.selected.style.model._modelObject) {
    window.selected.style.model._modelObject.removeFromParent();
  }
  window.selected.style.model = model;

  updateHead(window.selected.shape.model);
  applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));
  applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
  // applyMaterial(
  //   "/Silver-f0e1bef8-7480-40bb-a4aa-0a15c0518902",
  //   "/metal/diamond-white-1.dmat"
  // );
  // applyMaterial("WhiteMetal", "/metal/diamond-white-1.dmat");
  // applyMaterial("Gem 03", "/metal/diamond-white-1.dmat");
  // applyMaterial("Gem 01", "/metal/diamond-white-1.dmat");
  // applyMaterial("Gem 02", "/metal/diamond-white-1.dmat");
  diamondMaterialConfiguration(window.selected.style.model)

}




let lastShapeTime = 0;
let currentShape: any = datas.shape[0];

export async function shapeButtonClicked(button: any, data: any) {
  if (currentShape === data) {
    return;
  }

  currentShape = data;
  const time = Date.now();
  lastShapeTime = time;

  const c = window.categoryInstances.find((c) => c.category == "setting");
  c?.buttons.forEach((button) => {
    button.exit();
  });

  window.categoryInstances = window.categoryInstances.filter(
    (c) => c.category !== "setting"
  );
  window.categoryInstances.push(new Category(datas.setting, "setting", false,true));
  if (window.selected.setting.model) {
    window.selected.setting.model._modelObject.removeFromParent();
  }
  const model = await loadModel(data.model_link);
  if (lastShapeTime !== time) {
    if (model && model._modelObject) {
      model._modelObject.removeFromParent();
    }
    return;
  }
  if (!model) {
    return;
  }
  if (window.selected.shape.model && window.selected.shape.model._modelObject) {
    window.selected.shape.model._modelObject.removeFromParent();
  }
  window.selected.shape.model = model;

  applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
  applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));
  // applyMaterial("Gem 01", "/assets/diamond-material.dmat");
  // applyMaterial("Gem 02", "/assets/diamond-material.dmat");
  diamondMaterialConfiguration(window.selected.shape.model)
  updateHead(window.selected.shape.model);
}

export async function caratButtonClicked(data: any) {
  window.selected.carat.price = data.price;
  handleTotalPrice();
}




let lastSettingTime = 0;
let currentSetting: any = datas.setting[0];

export async function settingButtonClicked(data: any) {
  if (currentSetting === data) {
    return;
  }

  currentSetting = data;

  window.selected.setting.price = data.price;
  handleTotalPrice();
  const time = Date.now();
  lastSettingTime = time;
  if (window.selected.shape.model) {
    window.selected.shape.model._modelObject.removeFromParent();
  }
  const model = await loadModel(data.model_link);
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

  applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
  applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));
  // applyMaterial("Gem 01", "/metal/diamond-white-1.dmat");
  // applyMaterial("Gem 02", "/metal/diamond-white-1.dmat");
  diamondMaterialConfiguration(window.selected.setting.model)

  updateHead(window.selected.setting.model);
}



export async function metalButtonClicked(data: any) {
  window.selected.metal.price = data.price;
  handleTotalPrice();
  window.selected.metal.color = data.color;
  applyMaterial("Metal 01", getMaterialUrl(window.selected.metal.color));
  applyMaterial("Metal 02", getMaterialUrl(window.selected.metal.color));
}
