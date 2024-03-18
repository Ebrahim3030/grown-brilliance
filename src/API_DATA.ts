export const API_DATA = (window as any).API_DATA || {
    BASE_URL: "https://traumwerkdesign.de/api/",
    FIT_TO_VIEW: true,
    PROXY_URL: "https://generic-cors-proxy.repalash.workers.dev/",
    GET_PRODUCTS: "getProducts",
    GET_CLIENT_DATA: "getClientData",
    GET_PRODUCT_CONFIG: "getProductConfig/:productId",
    GET_STONES: "getStones/:hash",
    DETERMINE_PRICE: "determinePrice",
    PLACE_ORDER: "placeOrder",
    localStorage: window.localStorage,
}
