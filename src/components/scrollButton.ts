import "./scrollButton.css";

export class ScrollButton {
  target: HTMLElement;
  direction: 1 | -1;
  scrollButton: HTMLButtonElement;

  constructor(target: HTMLElement, direction: 1 | -1) {
    this.direction = direction;
    this.target = target;
    this.scrollButton = document.createElement("button");
    this.scrollButton.classList.add(
      `scroll-${direction == -1 ? "left" : "right"}-button`
    );
    let arrowImg = document.createElement("img");
    arrowImg.src =
      direction == -1 ? "/images/icons/left-arrow.svg" : "/images/icons/right-arrow.svg";
    this.scrollButton.appendChild(arrowImg);
    const a = target.children as any;
    this.scrollButton.style.height = `${a[0].getBoundingClientRect().height}px`;
    this.scrollButton.addEventListener("click", () => {
      this.handleScroll(a[0].getBoundingClientRect().width + 16);
    });
    target.parentElement?.appendChild(this.scrollButton);

    // Initial call to wait for animations and then update visibility
    this.initialUpdateVisibility();

    // Add resize event listener to directly update visibility without waiting for animations
    window.addEventListener("resize", () => this.updateVisibility());
  }

  handleScroll(width: number) {
    this.target.scrollBy({
      left: width * this.direction,
      behavior: "smooth",
    });
  }

  async waitForAnimations() {
    const shapeDiv = this.target;
    const elements = Array.from(shapeDiv.children);
    let animationsCompleted = 0;
    return new Promise<void>((resolve) => {
      elements.forEach((element) => {
        element.addEventListener("animationend", () => {
          animationsCompleted++;
          if (animationsCompleted === elements.length) {
            resolve();
          }
        });

        if (getComputedStyle(element).animationName === "none") {
          animationsCompleted++;
          if (animationsCompleted === elements.length) {
            resolve();
          }
        }
      });

      if (elements.length === 0) {
        resolve();
      }
    });
  }

  async initialUpdateVisibility() {
    await this.waitForAnimations();
    this.updateVisibility();
  }

  updateVisibility() {
    const categoryDiv = this.target;
    const children = categoryDiv.children;
    let totalWidth = 0;
    Array.from(children).forEach((child: any) => {
      totalWidth += child.getBoundingClientRect().width + 16; // Include the 1rem gap between buttons
    });
    const containerWidth = document
      .querySelector(".ring-customization")!
      .getBoundingClientRect().width;

    //if the total width of category div is greater than 40% of the configurator width, the scroll button should be visible
    if (totalWidth >= containerWidth * (80 / 100) && window.innerWidth >= 450) {
      this.scrollButton.style.display = "flex";
    } else {
      this.scrollButton.style.display = "none";
    }
  }
}
