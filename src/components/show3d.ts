import Products, {applyVariant} from "./product/Products";
import {setupViewer} from "./viewer/Viewer";

import {ViewerApp} from "webgi";
import Diamond from "./product/Diamond";
import {Close} from './close'

declare global {
    interface Window {
        webgiViewer: ViewerApp;
        selectedProducts: {
            "productId": number,
            "variantId": number,
            "alloys": string[],
            "stones": { "id": number, "position": string }[]
        }
        
    }
}
window.selectedProducts = {
    "productId": -1,
    "variantId": -1,
    "alloys": [],
    "stones": []
}

// natural, labgrown diamonds
function renderDiamonds() {
    const DiamondsContainer = document.getElementById("diamond")!;
    DiamondsContainer.addEventListener("click", () => {
        document.getElementById("details")!.style.display = "none";
        const sij = document.getElementById("ProductOptions")!;

        sij.style.display = "flex";
        sij.innerHTML = "";
        const diamondDiv = Diamond();
        sij.appendChild(diamondDiv);
    });
}

function clearScene() {
    const viewer = (window as any).webgiViewer;

    viewer!.scene.modelRoot.children.forEach((model: any) => {
        // @ts-ignore
        model?.dispose?.();
    });
    viewer?.scene.disposeSceneModels();

    //materials
    // const manager = viewer?.getManager();
    // if (!manager) return;
    // for (const material of manager!.materials!.getAllMaterials()) {
    //   if ((material as any).isDiamondMaterial) {
    //     material.dispose();
    //   }
    // }

    // viewer?.getPluginByType<any>("Diamond")?.disposeAllCacheMaps();
}

function closeButtonOnClick(){
    const show3dComponent = document.getElementById("canvas-div") as HTMLElement;
    document.getElementById("details")!.style.display = "none";
    document.getElementById("variant")!.innerHTML = "";
    document.getElementById("stones")!.innerHTML = "";
    document.getElementById("ProductOptions")!.style.display = "none";
    show3dComponent.style.visibility = "hidden";
    document.querySelector(".close-button")!.classList.add('hidden');
    document.getElementsByClassName('collections-header')[0].classList.remove('collections-header-inner');
    clearScene();
}

export default async function show3d(id: number) {
    renderDiamonds();

    const show3dComponent = document.getElementById("canvas-div") as HTMLElement;
    const closeButton = document.querySelector(".close-button") as HTMLButtonElement;
    closeButton.classList.remove('hidden');
    closeButton.onclick = closeButtonOnClick;

    console.log(document.querySelector('.collections-header'))
    document.querySelector('.collections-header')!.classList.add('collections-header-inner');

    const canvas = show3dComponent.querySelector(
        "#webGI-canvas"
    ) as HTMLCanvasElement;
    if (!(window as any).webgiViewer) {
        await setupViewer(canvas);
    }

    fetch(`https://traumwerkdesign.de/api/getProductConfig/${id}`)
        .then((res) => res.json())
        .then(async (data) => {
            const variant = data.data.variants[0]


            const alloys: Record<string, Alloy[]> = {};
            variant.alloys.forEach((alloy: any) => {
                if (alloys[alloy.layer]) {
                    alloys[alloy.layer].push(alloy);
                } else {
                    alloys[alloy.layer] = [];
                    alloys[alloy.layer].push(alloy);
                }
            });
            applyVariant(variant.id, alloys, variant.stoneconfigs, variant.model_link,id)


        })

    window.webgiViewer.scene.activeCamera.target.set(0, 0, 0);
    window.webgiViewer.scene.activeCamera.targetUpdated();

    const showCarat = document.getElementById("carat") as any;
    if (showCarat['eventListenerAdded']) {
        showCarat.removeEventListener("click", showCarat['eventHandler']);
    }
    const caratHandler = () => {
        document.getElementById("details")!.style.display = "none";
        document.getElementById("ProductOptions")!.innerHTML = ""
        document.getElementById("ProductOptions")!.style.display = "flex";
        fetch(`https://traumwerkdesign.de/api/getProductConfig/${id}`)
            .then((res) => res.json())
            .then((data) => {
                const variants = data.data.variants;
                variants.forEach((element: any) => {
                    const a: Record<string, Alloy[]> = {};
                    element.alloys.forEach((alloy: Alloy) => {
                        if (a[alloy.layer]) {
                            a[alloy.layer].push(alloy);
                        } else {
                            a[alloy.layer] = [];
                            a[alloy.layer].push(alloy);
                        }
                    });
                    const products = Products(
                        element.id,
                        element.name,
                        a,
                        element.stoneconfigs,
                        element.model_link,
                        id
                    );
                    document.getElementById("ProductOptions")?.appendChild(products!);
                });
                document.getElementById("ProductOptions")?.appendChild(Close());
            });

        document.getElementById("ProductOptions")!.style.display = "flex";
        const alloyContainer = document.getElementById("ProductOptions")!;
        alloyContainer.innerHTML = "";
    };
    showCarat.addEventListener("click", caratHandler);
    showCarat['eventListenerAdded'] = true;
    showCarat['eventHandler'] = caratHandler;


    return show3dComponent;
}

interface Alloy {
    label: string;
    name: string;
    layer: string;
}

