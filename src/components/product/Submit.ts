
export function placeOrder(){
    const url = "https://traumwerkdesign.de/api/placeOrder";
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
