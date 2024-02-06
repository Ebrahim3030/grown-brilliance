import Collections from "./components/collections";
import show3d from "./components/show3d";
import configurations from './myJson.json';




// configurations.forEach(element => {
//   const collectionElements = Collections(element.collectionName, element.image, element.options);
//   document.getElementById("collections")?.appendChild(collectionElements!);
// });




 fetch("https://traumwerkdesign.de/api/getProducts")
  .then(res=>res.json())
  .then(data=>data.data.forEach((element: { products: { [s: string]: unknown; } | ArrayLike<unknown>; name: string; image_link: string; }) => {
    const productsArray = Object.values(element.products);
    
    const collectionElements = Collections(element.name, element.image_link, productsArray);
    document.getElementById("collections")?.appendChild(collectionElements!);
    

   
  }))

  

  
  
