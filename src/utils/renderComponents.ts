import { Button } from "../components/Button";
import { ScrollButton } from "../components/scrollButton";

export class Category {
  data;
  category;
  callback;
  buttons: Button[];

  constructor(
    data: any,
    category: string,
    callback?: Function,
    allowScroll?: boolean
  ) {
    this.data = data;
    this.category = category;
    this.callback = callback;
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

    this.data.forEach((element: any) => {
      const typeButton = new Button(
        element,
        this.category,
        this.update.bind(this)
      );
      typeButton.addButtonToDOM();
      this.buttons.push(typeButton);
    });

    if (this.callback) {
      this.callback();
    }
  }
}
