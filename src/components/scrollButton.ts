
import "./scrollButton.css";


export class ScrollButton {
  target: HTMLElement;
  direction: 1|-1
  constructor(target: HTMLElement,direction:1 | -1) {
    this.direction=direction
    this.target = target;
    let scrollButton = document.createElement("button");
    scrollButton.classList.add(`scroll-${direction==-1?"left":"right"}-button`);
    let arrowImg = document.createElement("img");
    arrowImg.src = direction == -1 ? "/images/left-arrow.png" : "/images/right-arrow.png"; 
    scrollButton.appendChild(arrowImg);
    scrollButton.addEventListener("click", () => {
        this.handleScroll(140)
    });
    target.parentElement?.appendChild(scrollButton)
  }

  handleScroll(width: number) {
    this.target.scrollBy({
      left: width*this.direction,
      behavior: "smooth",
    });
  }

}

