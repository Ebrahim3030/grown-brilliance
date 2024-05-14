
export function updateContainerDimensions(){
    const container = document.getElementById('canvas-container') as HTMLElement;
    const mainSection = document.getElementById('main-section') as HTMLElement;

    function updateContainerDimensions() {
        const isPortrait = window.innerWidth < window.innerHeight;
        container.className = isPortrait ? 'container portrait' : 'container landscape';
        mainSection.className=isPortrait ? 'main-section flex-col' : 'main-section flex-row';
        container.style.setProperty('--p-vh', window.innerHeight * 0.01 + 'px');
        container.style.setProperty('--p-vw', window.innerWidth * 0.01 + 'px');
    }
    window.addEventListener('resize', updateContainerDimensions);
    updateContainerDimensions()
}



//A function handling hiding scroll button if not needed 
export async function updateScrollButtonVisibility() {
    const shapeScrollButton = document.getElementById("shape");
    const leftScroll = shapeScrollButton!.querySelector(".scroll-left-button") as HTMLElement;
    const rightScroll = shapeScrollButton!.querySelector(".scroll-right-button") as HTMLElement;
    const shapeDiv = document.querySelector(".shape-div");

    const waitForAnimations = () => {
        return new Promise<void>((resolve) => {
            const elements = Array.from(shapeDiv!.children);
            let animationsCompleted = 0;
            elements.forEach(element => {
                element.addEventListener('animationend', () => {
                    animationsCompleted++;
                    if (animationsCompleted === elements.length) {
                        resolve();
                    }
                });

                if (getComputedStyle(element).animationName === 'none') {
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
    };
    await waitForAnimations(); 

    const ScrollButtonVisibility = async () => {
        const children = shapeDiv!.children;
        let totalWidth = 0;
        Array.from(children).forEach((child: any) => {
            totalWidth += child.getBoundingClientRect().width + 16;  // Include margin
        });
        const containerWidth = document.querySelector(".ring-customization")!.getBoundingClientRect().width;
        if (totalWidth >= containerWidth * (80 / 100)) {
            leftScroll.style.display = "block";
            rightScroll.style.display = "block";
        } else {
            leftScroll.style.display = "none";
            rightScroll.style.display = "none";
        }
    };

    window.addEventListener('resize', ScrollButtonVisibility);
    ScrollButtonVisibility();
}
