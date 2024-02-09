export function determinePrice(){
    const url = "https://traumwerkdesign.de/api/determinePrice";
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
        const price = data.data.price;
        console.log("Price:", price);
        const priceDetermine=document.getElementById("price") as HTMLElement
        priceDetermine.innerHTML= "price : "+price    
          
        
    })
    .catch(error => {
        console.error("There was a problem with your fetch operation:", error);
    });
  
}