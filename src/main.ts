import Collections from "./components/collections";
import {TraumwerkAPI} from './api'
import { updateAllUI } from "./handleMultiLanguage";
import Diamond from "./components/product/Diamond";

async function fetchData() {
  const api = new TraumwerkAPI()
  window.tapi = api;

  try {
    const collections = await api.getCollections()
    const clientData = await api.getClientData()

    document.querySelector('.designer-name')!.innerHTML = clientData.company_name
    const logoImageElement = document.querySelector(".logo") as HTMLImageElement;
    if (clientData.image_link){
      logoImageElement.src = clientData.image_link;
    }
    

    collections.forEach((element) => {
      const collectionElements = Collections(element);
      document.getElementById("collections")?.appendChild(collectionElements);
    });
  } catch (error) {
    console.error("Error fetching data:", error);
  }

}
fetchData()


//update the UI strings
document.addEventListener("DOMContentLoaded", function() {
  updateAllUI();
});


const a=document.getElementById("diamond-button")!
console.log(a)