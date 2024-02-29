import { handleScroll } from "../utils/handleScrollButtons";
import "./scrollButton.css";

// export function rightScroll(div: string) {
//   let scrollRight = document.createElement("button");
//   scrollRight.classList.add("scroll-right-button");
//   scrollRight.innerHTML = /*html*/ `
           
//              > 
//     `;
//   scrollRight.addEventListener("click", () => {
//     switch (div) {
//       case "style-div":
//         {
//           handleScroll(div, 140);
//         }
//         break;

//       case "shape-div":
//         {
//           handleScroll(div, 100);
//         }
//         break;

//       case "setting-div":
//         {
//           handleScroll(div, 110);
//         }
//         break;

//       default:
//         break;
//     }
//   });
//   return scrollRight;
// }

// export function leftScroll(div: string) {
//   let scrollLeft = document.createElement("button");
//   scrollLeft.classList.add("scroll-left-button");
//   scrollLeft.innerHTML = /*html*/ `
           
//             <
//     `;
//   scrollLeft.addEventListener("click", () => {
//     switch (div) {
//       case "style-div":
//         {
//           handleScroll(div, -140);
//         }
//         break;

//       case "shape-div":
//         {
//           handleScroll(div, -100);
//         }
//         break;

//       case "setting-div":
//         {
//           handleScroll(div, -110);
//         }
//         break;

//       default:
//         break;
//     }
//   });
//   return scrollLeft;
// }

export class ScrollButton {
  target: HTMLElement;
  direction: 1|-1
  constructor(target: HTMLElement,direction:1 | -1) {
    this.direction=direction
    this.target = target;
    let scrollLeft = document.createElement("button");
    scrollLeft.classList.add(`scroll-${direction==-1?"left":"right"}-button`);
    scrollLeft.innerHTML = direction==-1?`<`:`>`;
    scrollLeft.addEventListener("click", () => {
        this.handleScroll(140)
    });
    target.parentElement?.appendChild(scrollLeft)
  }

  handleScroll(width: number) {
    this.target.scrollBy({
      left: width*this.direction,
      behavior: "smooth",
    });
  }

}

