export function getMaterialUrl(name: string) {
    switch (name) {
      case "White Gold":
        return "/metal/White.pmat";
      case "Yellow Gold":
        return "/metal/Yellow.pmat";
      case "Rose Gold":
        return "/metal/Rose.pmat";
    }
  
    return "";
  }
  
