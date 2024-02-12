import {API_DATA} from '../../API_DATA'

export function placeOrder(){
    const url = API_DATA.BASE_URL + API_DATA.PLACE_ORDER;
    const payload = window.selectedProducts


    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        return response.json();
    })
    .then(data => {
       console.log(data)

    })
    .catch(error => {
        console.error("There was a problem with your fetch operation:", error);
    });


}
