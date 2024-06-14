import "./category.css";
import { Style, Type, Shape, Setting, Carat, Metal } from "../api";
import { Button } from "./Button";
import incompaltibilityData from "../incompatibility.json";
import { ScrollButton } from "./scrollButton";
import { timeout } from "webgi";
import { refreshCategories } from "../utils/utulitiesFunctions";

export class Category {
  data;
  category;
  buttons: Button[];
  selectFirst: boolean;

  constructor(
    data: Type[] | Style[] | Shape[] | Setting[] | Carat[] | Metal[],
    category: string,
    allowScroll?: boolean,
    selectFirst?: boolean
  ) {
    this.data = data;
    this.category = category;
    this.buttons = [];
    this.selectFirst = selectFirst ?? false;

    this.renderButtons();

    const categoryDiv = document.getElementById(this.category + "-div");
    if (categoryDiv && allowScroll) {
      new ScrollButton(categoryDiv, -1);
      new ScrollButton(categoryDiv, 1);
    }
  }

  update() {
    this.buttons.forEach((button) => {
      button.updateSelectedButtonStyleAndIncompatibility();
    });
  }

  async renderButtons() {
    const categoryDiv = document.getElementById(this.category + "-div");
    if (!categoryDiv) return;

    // Clear existing buttons and "Show More" elements
    categoryDiv.innerHTML = "";  
    const shouldShowMore = !["shape", "carat", "metal"].includes(this.category);
  
    if (shouldShowMore) {
      let btnInco;
      let initialCount = 12;
  
      const additionalContentDiv = document.createElement("div");
      additionalContentDiv.classList.add(
        "additional-content",
        "hidden",
        "style-div"
      );
  
      for (let i = 0; i < this.data.length; i++) {
        let element = this.data[i];
        if (
          incompaltibilityData[
            this.category as keyof typeof incompaltibilityData
          ]
        ) {
          btnInco = incompaltibilityData[
            this.category as keyof typeof incompaltibilityData
          ].find((b) => b.id === element.id)?.incompatible;
        }
        const button = new Button(element, this.category, btnInco);
  
        // Create a container div for each button
        const buttonContainer = document.createElement("div");
        buttonContainer.classList.add("button-container");
        buttonContainer.appendChild(button.buttonDOM);
  
        if (i < initialCount) {
          categoryDiv.appendChild(buttonContainer);
        } else {
          additionalContentDiv.appendChild(buttonContainer);
        }
  
        this.buttons.push(button);
        await timeout(70);
      }
  
      const showMoreButton = document.createElement("div");
      showMoreButton.classList.add(
        "show-more-button",
        "flex",
        "flex-col",
        "justify-center",
        "items-center",
        "uppercase"
      );
      showMoreButton.innerHTML = `
        Show More
        <img src="/images/buttons/arrow-down.png" alt="Arrow Down" class="ml-2 w-4 h-4" id="${this.category}-show-more-icon" />
      `;
  
      categoryDiv.appendChild(additionalContentDiv);
      categoryDiv.appendChild(showMoreButton);
  
      showMoreButton.addEventListener("click", () => {
        const arrowIcon = showMoreButton.querySelector("img");
        if (arrowIcon) {
          if (additionalContentDiv.classList.contains("hidden")) {
            additionalContentDiv.classList.remove("hidden");
            additionalContentDiv.classList.add("category");
            arrowIcon.classList.add("rotate-180");
            showMoreButton.innerHTML = `
              Show Less
              <img src="/images/buttons/arrow-down.png" alt="Arrow Up" class="ml-2 w-4 h-4 rotate-180" id="${this.category}-show-more-icon" />
            `;
          } else {
            additionalContentDiv.classList.add("hidden");
            additionalContentDiv.classList.remove("category");
            showMoreButton.innerHTML = `
              Show More
              <img src="/images/buttons/arrow-down.png" alt="Arrow Down" class="ml-2 w-4 h-4" id="${this.category}-show-more-icon" />
            `;
            arrowIcon.classList.remove("rotate-180");
          }
        }
      });
    } else {
      let btnInco;
      for (let i = 0; i < this.data.length; i++) {
        let element = this.data[i];
        if (
          incompaltibilityData[
            this.category as keyof typeof incompaltibilityData
          ]
        ) {
          btnInco = incompaltibilityData[
            this.category as keyof typeof incompaltibilityData
          ].find((b) => b.id === element.id)?.incompatible;
        }
        const button = new Button(element, this.category, btnInco);
  
        if (["shape", "carat", "metal"].includes(this.category)) {
          // Directly append button without container div
          categoryDiv.appendChild(button.buttonDOM);
        } else {
          // Create a container div for each button
          const buttonContainer = document.createElement("div");
          buttonContainer.classList.add("button-container");
          buttonContainer.appendChild(button.buttonDOM);
  
          categoryDiv.appendChild(buttonContainer);
        }
  
        this.buttons.push(button);
        await timeout(70);
      }
    }
  
    if (this.selectFirst) {
      //@ts-ignore
      window.selected[this.category].inco = this.buttons[0].inco;
      refreshCategories();
    }
  }
}
