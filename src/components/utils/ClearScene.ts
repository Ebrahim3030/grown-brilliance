export function clearScene() {
    const viewer = (window as any).webgiViewer;
    viewer!.scene.modelRoot.children.forEach((model: any) => {
      // @ts-ignore
      model?.dispose?.();
    });
    viewer?.scene.disposeSceneModels();
  
  }