import {API_DATA} from '../../API_DATA'

// Modified placeOrder to accept additional parameters
export function placeOrder(commissionNumber:any, comment:string) {
    const url = API_DATA.BASE_URL + API_DATA.PLACE_ORDER;
    // Updated payload to include commissionNumber and comment
    const payload = {
        selectedProducts: window.selectedProducts,
        commissionNumber: commissionNumber,
        comment: comment
    };
  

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

export function inputSubmit() {

    const commissionNumberInput = document.querySelector('.commission-number') as HTMLInputElement;
    const commentInput = document.querySelector('.comment-input') as HTMLInputElement;

    const commissionNumber = commissionNumberInput.value.trim();
    const comment = commentInput.value.trim();

    if (commissionNumber === '' || comment === '') {
        alert("Please fill in all the input fields.");
        return;
    }

    console.log(commissionNumber);
    console.log(comment);

    commissionNumberInput.value = '';
    commentInput.value = '';

    // Modified to pass commissionNumber and comment to placeOrder
    placeOrder(commissionNumber, comment);

    document.getElementById("checkout-layer")!.style.display = "none";
    const submissionIndicator = document.getElementById("submission-indicator") as HTMLElement;
    submissionIndicator.style.display = "block";

    setTimeout(() => {
        submissionIndicator.style.display = "none";
    }, 3000);
}