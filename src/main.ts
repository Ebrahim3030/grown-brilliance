import Collections from "./components/collections";









 fetch("https://traumwerkdesign.de/api/getProducts")
  .then(res=>res.json())
  .then(data=>data.data.forEach((element: { products: { [s: string]: unknown; } | ArrayLike<unknown>; name: string; image_link: string; }) => {
    const productsArray = Object.values(element.products);
    
    const collectionElements = Collections(element.name, element.image_link, productsArray);
    document.getElementById("collections")?.appendChild(collectionElements!);
    

   
  }))

  
  