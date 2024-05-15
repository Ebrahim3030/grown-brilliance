export function getMaterialUrl(name: string) {
    switch (name) {
      case "White Gold":
        return "./public/metal/White.pmat";
      case "Yellow Gold":
        return "./public/metal/Yellow.pmat";
      case "Rose Gold":
        return "./public/metal/Rose.pmat";
    }
  
    return "";
  }
  
