const container = document.getElementById('canvas-container') as HTMLElement;
const mainSection = document.getElementById('main-section') as HTMLElement;
export function updateContainerDimensions() {
    const isPortrait = window.innerWidth < window.innerHeight;
    container.className = isPortrait ? 'container portrait' : 'container landscape';
    mainSection.className=isPortrait ? 'main-section flex-col' : 'main-section flex-row';
    container.style.setProperty('--p-vh', window.innerHeight * 0.01 + 'px');
    container.style.setProperty('--p-vw', window.innerWidth * 0.01 + 'px');
}

window.addEventListener('resize', updateContainerDimensions);
updateContainerDimensions();  
