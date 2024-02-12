import Collections from "./components/collections";
import {API_DATA} from './API_DATA'
import {TraumwerkAPI} from './api'

async function fetchData() {
  const api = new TraumwerkAPI()
  window.tapi = api;

  try {
    const collections = await api.getCollections()
    const clientData = await api.getClientData()

    document.querySelector('.designer-name')!.innerHTML = clientData.company_name

    collections.forEach((element) => {
      const collectionElements = Collections(element);
      document.getElementById("collections")?.appendChild(collectionElements);
    });
  } catch (error) {
    console.error("Error fetching data:", error);
  }

}
fetchData()

