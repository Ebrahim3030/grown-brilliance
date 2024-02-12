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
    // const camera = (window as any).webgiViewer.scene.activeCamera.toJSON();
    clearScene();
    if (!(window as any).webgiViewer) {
        setupViewer(canvas);
    }
    await (window as any).webgiViewer.load(API_DATA.PROXY_URL + variant.model_link);
    // (window as any).webgiViewer.scene.activeCamera.fromJSON(camera);
    API_DATA.FIT_TO_VIEW && await (window as any).webgiViewer.fitToView()
    renderMetals(config, variant);
    renderStones(config, variant);

    const alloy = variant.alloys[0];
    const b = alloy.label;

    const s = b.replace(/^\d+\s*/, '');

    ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
        alloy.layer,
        getMaterialUrl(s)
    );
    const c = variant.stoneconfigs[0].layer;
    const d = variant.stoneconfigs[0].hash;
    let asa = await window.tapi.getStones(d);

    ((window as any).materialPresetsPlugin as MaterialPresetPlugin).apply(
        c,
        getDiamondUrl(asa[0]?.type)
    );
}

const clearScene = () => {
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
    variant.stoneconfigs.forEach((stone: any) => {
        let hash = stone.hash;
        fetch(API_DATA.BASE_URL + API_DATA.GET_STONES.replace(':hash', hash))
            .then((res) => res.json())
            .then((data: any) => {
                const stonesData = data.data;
                const stonesElement = StoneConfig(stone.layer, stonesData, stone.position);
                stonesContainer.appendChild(stonesElement);
            });
    });
}
