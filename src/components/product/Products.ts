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
        getMaterialUrl(variant.alloys[0].label.replace(/^\d+\s*/, ''))
    );

    let stones = await window.tapi.getStones(variant.stoneconfigs[0].hash);
    await ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
        variant.stoneconfigs[0].layer,
        getDiamondUrl(stones[0]?.type)
    );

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

function renderMetals(product: ProductConfig, variant: Variant) {
    const variantsContainer = document.getElementById("variant")!;
    variantsContainer.innerHTML = "";

    const variantElement = Variants(product, variant);
    variantsContainer.appendChild(variantElement);
}

function renderStones(product: ProductConfig, variant: Variant) {
    const stonesContainer = document.getElementById("stones")!;
    stonesContainer.innerHTML = "";
    variant.stoneconfigs.forEach(async (stone) => {
        const stones = await window.tapi.getStones(stone.hash)
        const stonesElement = StoneConfig(stone.layer, stones, stone.position);
        stonesContainer.appendChild(stonesElement);
    });
}
