

    // General UI updates
    const updateGeneralUI = () => {
      const submissionSuccessElement = document.querySelector(".submission-success");
      const submitButtonElement = document.getElementById("submit");
      const exitElement = document.querySelector(".close-button");
      if (submissionSuccessElement) submissionSuccessElement.textContent = window.UI_STRINGS.general.submissionSuccess;
      if (submitButtonElement) submitButtonElement.textContent = window.UI_STRINGS.general.submitButton;
      if (exitElement) exitElement.textContent = window.UI_STRINGS.general.exitButton;
    };
  
    // Collections UI updates
    const updateCollectionsUI = () => {
      const collectionsHeaderElement = document.getElementById("collectionsHeader");
      const pathLine = document.getElementById("path");
      if (pathLine) pathLine.textContent = window.UI_STRINGS.collections.path;
      if (collectionsHeaderElement) collectionsHeaderElement.textContent = window.UI_STRINGS.collections.header;
    };
  
    // Checkout UI updates
    const updateCheckoutUI = () => {
        const contactInfoElement = document.querySelector(".contct-information h3"); 
        const commissionNumberInput = document.querySelector("input.commission-number"); 
        const commentInput = document.querySelector("input.comment-input");      
        if (contactInfoElement) contactInfoElement.textContent = window.UI_STRINGS.checkout.contactInfo;
        if (commissionNumberInput) commissionNumberInput.setAttribute("placeholder", window.UI_STRINGS.checkout.commissionNumberPlaceholder);
        if (commentInput) commentInput.setAttribute("placeholder", window.UI_STRINGS.checkout.addCommentPlaceholder);
      

        const productDetailsElement = document.querySelector(".product-details h3");   
        if (productDetailsElement) productDetailsElement.textContent = window.UI_STRINGS.checkout.productDetails;
      

        const variantElement = document.getElementById("key-variant");
        const metalElement = document.getElementById("key-metal");
        const stoneElement = document.getElementById("key-stone");
        const colorElement = document.getElementById("key-colour");
        const clarityElement = document.getElementById("key-clarity");
        const cutElement = document.getElementById("key-cut");
        const polishElement = document.getElementById("key-polish");
        const symmetryElement = document.getElementById("key-symmetry");
        if (variantElement) variantElement.textContent = window.UI_STRINGS.checkout.variant;
        if (metalElement) metalElement.textContent = window.UI_STRINGS.checkout.metal;
        if (stoneElement) stoneElement.textContent = window.UI_STRINGS.checkout.stone;
        if (colorElement) colorElement.textContent = window.UI_STRINGS.checkout.color;
        if (clarityElement) clarityElement.textContent = window.UI_STRINGS.checkout.clarity;
        if (cutElement) cutElement.textContent = window.UI_STRINGS.checkout.cut;
        if (polishElement) polishElement.textContent = window.UI_STRINGS.checkout.polish;
        if (symmetryElement) symmetryElement.textContent = window.UI_STRINGS.checkout.symmetry;
      };
  
 
      export const updateAllUI = () => {
        if (!window.UI_STRINGS) {
          console.error("UI strings configuration is missing!");
          return;
        }
      
        updateGeneralUI();
        updateCollectionsUI();
        updateCheckoutUI();
      
      };


