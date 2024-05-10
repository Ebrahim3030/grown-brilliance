import { API_DATA } from "../../API_DATA";

// Modified placeOrder to accept additional parameters
export function placeOrder() {
  const url = API_DATA.BASE_URL + API_DATA.PLACE_ORDER;
  // Updated payload to include commissionNumber and comment
  const payload =window.selectedProducts


  fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
    })
    .catch((error) => {
      console.error("There was a problem with your fetch operation:", error);
    });
}


export function inputSubmit() {
const submit = document.getElementById("submit") as HTMLElement;
submit.addEventListener("click", () => {
  const commissionNumberInput = document.querySelector(
    ".commission-number"
  ) as HTMLInputElement;
  const commentInput = document.querySelector(
    ".comment-input"
  ) as HTMLInputElement;
  
  window.selectedProducts.options.commissionNo = commissionNumberInput.value.trim();
  window.selectedProducts.options.comment = commentInput.value.trim();
  
  // if (window.selectedProducts.options.commissionNo === "" || window.selectedProducts.options.comment === "") {
  //   alert("Please fill in all the input fields.");
  //   return;
  // }
  
  
  commissionNumberInput.value = "";
  commentInput.value = "";
  
  
  placeOrder();
  
  document.getElementById("checkout-layer")!.style.display = "none";
  const submissionIndicator = document.getElementById(
    "submission-indicator"
  ) as HTMLElement;
  submissionIndicator.style.display = "block";
  
  setTimeout(() => {
    submissionIndicator.style.display = "none";
  }, 3000);
  
});
}


