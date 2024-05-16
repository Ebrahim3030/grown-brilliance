
import "./scrollButton.css";


export class ScrollButton {
  target: HTMLElement;
  direction: 1|-1;
  constructor(target: HTMLElement,direction:1 | -1) {
    this.direction=direction
    this.target = target;
    let scrollButton = document.createElement("button");
    scrollButton.classList.add(`scroll-${direction==-1?"left":"right"}-button`);
    let arrowImg = document.createElement("img");
    arrowImg.src = direction == -1 ? "/images/left-arrow.svg" : "/images/right-arrow.svg"; 
    scrollButton.appendChild(arrowImg);
    const a=target.children as any;
    scrollButton.style.height=`${a[0].getBoundingClientRect().height}px`
    scrollButton.addEventListener("click", () => {
      // console.log(a[0].getBoundingClientRect().width)


      //adding the 1rem gap to the option total length
        this.handleScroll(a[0].getBoundingClientRect().width + 16)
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

