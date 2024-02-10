import Collections from "./components/collections";







async function fetchData() {
  try {
    const response = await fetch("https://traumwerkdesign.de/api/getProducts");
    const data = await response.json();
    
    data.data.forEach((element:any) => {
      const productsArray = Object.values(element.products);
      const collectionElements = Collections(element.name, element.image_link, productsArray);
      document.getElementById("collections")?.appendChild(collectionElements);
    });
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
fetchData()

