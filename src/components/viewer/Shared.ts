export function getMaterialUrl(name: string) {
    switch (name) {
      case "White Gold":
        return "/metal/white.pmat";
      case "Yellow Gold":
        return "/metal/yellow.pmat";
      case "Rose Gold":
        return "/metal/rose.pmat";
    }
  
    return "";
  }
  
