import Variants from "./Variants";
import {setupViewer} from "../viewer/Viewer";


import StoneConfig from "./StoneConfig";
import {getDiamondUrl, getMaterialUrl} from "../viewer/Shared";
import {MaterialPresetPlugin} from "../viewer/MaterialPresetPlugin";
import {determinePrice} from "./Price";
import {API_DATA} from '../../API_DATA'
import {Alloy, ProductConfig, Variant} from '../../api'

let currentSelectedCarat: HTMLElement | null = null;

function handleClickCarat(clickedCarat: HTMLElement) {
    if (currentSelectedCarat) {
        currentSelectedCarat.classList.remove("selected-carat")
    }
    currentSelectedCarat = clickedCarat;
    currentSelectedCarat.classList.add("selected-carat")
}
// document.addEventListener("DOMContentLoaded", function() {
//     const DiamondsContainer = document.getElementById("diamond")!;
//     DiamondsContainer.addEventListener("click", () => {
//         document.getElementById("details")!.style.display = "none";
//         const sij = document.getElementById("ProductOptions")!;
//         sij.style.display = "flex";

//         // Remove all child nodes from sij
//         while (sij.firstChild) {
//             sij.removeChild(sij.firstChild);
//         }

//         const diamondDiv = document.getElementById("diamond-button")!;
//         const naturalOption = document.getElementById("naturalOption") as HTMLElement;
//         console.log(diamondDiv);

//         sij.appendChild(diamondDiv);
//     });
// });
export default function Products(
    variant: Variant,
    config: ProductConfig
) {
    const caratButton = document.createElement("button");
    caratButton.className = "caratName"
    caratButton.innerText = variant.name;

    caratButton.addEventListener("click", async (): Promise<any> => {
        document.getElementById("checkout-variant")!.innerHTML = variant.name
        // await applyVariant(variantId, metals, stones, model, id, caratButton)
        await applyVariant(variant, config, caratButton)
        determinePrice(config.id, variant.id)
    });
    const firstCaratButton = document.querySelector(".caratName") as HTMLElement;
    if (firstCaratButton) {
        handleClickCarat(firstCaratButton);
    }

    return caratButton;
}

// export async function applyVariant(variantId: number, metals: Record<string, Alloy[]>, stones: any[], model: string, id: any, caratButton?: any) {
export async function applyVariant(variant: Variant, config: ProductConfig, caratButton?: any) {
    window.selectedProducts.variantId = variant.id

    if (caratButton) {
        handleClickCarat(caratButton);
    }

    const canvas = document.getElementById(
        "#webGI-canvas"
    ) as HTMLCanvasElement;
    // const camera = window.webgiViewer.scene.activeCamera.toJSON();
    clearScene();
    if (!window.webgiViewer) {
        await setupViewer(canvas);
    }

    window.webgiViewer.renderEnabled = false

    await window.webgiViewer.load(API_DATA.PROXY_URL + variant.model_link);
    // window.webgiViewer.scene.activeCamera.fromJSON(camera);

    await ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
        variant.alloys[0].layer,
        getMaterialUrl(variant.alloys[0].name)
    );
    // @ts-ignore
    const stones = await window.tapi.getStones(variant.stoneconfigs?.[0]?.hash);
    if (stones && stones[0]?.type) {
        const diamondUrl = stones[0]?.type ? getDiamondUrl(stones[0].type) : undefined;
        if (diamondUrl) {
            
            await ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
                // @ts-ignore
                variant.stoneconfigs?.[0]?.layer,
                diamondUrl
            );
        }
    }
    window.webgiViewer.renderEnabled = true

    API_DATA.FIT_TO_VIEW && await window.webgiViewer.fitToView()

    renderMetals(config, variant);
    renderStones(config, variant);

}

const clearScene = () => {
    const viewer = window.webgiViewer;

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
};



function renderMetals(product: ProductConfig, variant: any) {
    const variantsContainer = document.getElementById("variant")!;
    variantsContainer.innerHTML = "";

    const variantElement = Variants(product, variant);
    variantsContainer.appendChild(variantElement);
}

function renderStones(product: ProductConfig, variant: any) {
    console.log(variant)
    const stonesContainer = document.getElementById("stones")!;
    stonesContainer.innerHTML = "";
    if (variant.stoneconfigs){

        variant.stoneconfigs.forEach(async (stone:any) => {
            const stones = await window.tapi.getStones(stone.hash)
            const stonesElement = StoneConfig(stone.layer, stones, stone.position);
            stonesContainer.appendChild(stonesElement);
        });
    }
}

const slider: HTMLElement | null = document.querySelector('#ProductOptions');

    if (slider) {
        let isDown: boolean = false;
        let startX: number;
        let scrollLeft: number;

        slider.addEventListener('mousedown', (e: MouseEvent) => {
            isDown = true;
            slider.style.cursor = 'grabbing';
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.style.cursor = 'grab';
        });

        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.style.cursor = 'grab';
        });

        slider.addEventListener('mousemove', (e: MouseEvent) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) ; // The number 3 will determine the scroll speed
            slider.scrollLeft = scrollLeft - walk;
        });
    }
