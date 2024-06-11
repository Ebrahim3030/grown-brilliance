import {  updateInputSubmit } from "./Submit";

const setTextContent = (selector:string, text:string) => {
  const element = document.querySelector(selector);
  if (element) element.textContent = text;
};


const setInputPlaceholder = (selector:string, placeholder:string) => {
  const input = document.querySelector(selector);
  if (input) input.setAttribute("placeholder", placeholder);
};


const updateGeneralUI = () => {
  setTextContent(".submission-success", window.UI_STRINGS.general.submissionSuccess);
  setTextContent("#submit", window.UI_STRINGS.general.submitButton);
  setTextContent(".close-button", window.UI_STRINGS.general.exitButton);
};


const updateCollectionsUI = () => {
  setTextContent("#path", window.UI_STRINGS.collections.path);
  setTextContent("#collectionsHeader", window.UI_STRINGS.collections.header);
};


const updateCheckoutUI = () => {
  setTextContent(".contact-information h3", window.UI_STRINGS.checkout.contactInfo);
  setInputPlaceholder("input.commission-number", window.UI_STRINGS.checkout.commissionNumberPlaceholder);
  setInputPlaceholder("input.comment-input", window.UI_STRINGS.checkout.addCommentPlaceholder);
  setTextContent(".product-details h3", window.UI_STRINGS.checkout.productDetails);

  const keys = ["variant", "metal", "stone", "color", "clarity", "cut", "polish", "symmetry"];
  keys.forEach(key => {
    setTextContent(`#key-${key}`, window.UI_STRINGS.checkout[key]);
  });
  updateInputSubmit()
};

// Main function to update all UI components
export const updateAllUI = () => {
  if (!window.UI_STRINGS) {
    console.error("UI strings configuration is missing!");
    return;
  }

  updateGeneralUI();
  updateCollectionsUI();
  updateCheckoutUI();
};
