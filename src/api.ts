import {API_DATA} from './API_DATA'

export class TraumwerkAPI{
    cache: Record<string, any> = {}
    localstorge = API_DATA.localStorage as Storage | undefined

    saveCache(type: string, id: string|number, value: any){
        value = JSON.stringify(value)
        id = type + '-' + id
        this.cache[id] = value
        this.localstorge?.setItem(id, value) // todo clear this everyday.
    }

    getCache(type: string, id: string|number){
        id = type + '-' + id
        const res = this.cache[id] ?? this.localstorge?.getItem(id)
        return res !== undefined ? JSON.parse(res) : res;
    }

    /**
     * Collections with productsnloooooooo""""""""""""""""""""""""""""""''""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""444444444444444444444444444444444444444444444444444444                                                          "
     */
    async getCollections(): Promise<Collection[]> {
        const response = await fetch(API_DATA.BASE_URL + API_DATA.GET_PRODUCTS);
        let res = (await response.json())?.data as Collection[] || [sampleCollection]
        console.log("res",res)
        this.saveCache('collections', 'all', res)
        return res
    }

    /**
     * Get the client data
     */
    async getClientData(): Promise<ClientData> {
        const cache = this.getCache('clientData', 'all')
        if(cache) return cache

        const response = await fetch(API_DATA.BASE_URL + API_DATA.GET_CLIENT_DATA);
        let res = (await response.json())?.data as ClientData || sampleClientData
        this.saveCache('clientData', 'all', res)
        return res;
    }

    /**
     * Product data with variants
     * @param productId
     */
    async getProductConfig(productId: number): Promise<ProductConfig> {
        const cache = this.getCache('productConfig', productId)
        if(cache) return cache
        const response = await fetch(API_DATA.BASE_URL + API_DATA.GET_PRODUCT_CONFIG.replace(':productId', productId.toString()));
        const data = (await response.json())?.data || sampleProductConfig
        this.saveCache('productConfig', productId, data)
        return data
    }

    /**
     * Stones for a product
     * @param hash
     */
    async getStones(hash: string): Promise<Stone[]> {
        const cache = this.getCache('stones', hash)
        if(cache) return cache
        const response = await fetch(API_DATA.BASE_URL + API_DATA.GET_STONES.replace(':hash', hash));
        const data = (await response.json())?.data as Stone[] || [sampleStone]
        this.saveCache('stones', hash, data)
        return data
    }

    /**
     * Determine the price of a configuration
     * @param payload
     */
    async determinePrice(payload: SubmitProductPrice): Promise<Price> {
        const url = API_DATA.BASE_URL + API_DATA.DETERMINE_PRICE;
        const response = await (await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })).json()
        return response?.data || samplePrice
    }

    /**
     * Place an order
     * @param payload
     */
    async placeOrder(payload: SubmitProduct): Promise<boolean> {
        const response = await fetch(API_DATA.BASE_URL + API_DATA.PLACE_ORDER, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });
        const status = (await response.json())?.status
        return status === 'success'
    }


}

const sampleCollection: Collection = {
    "id": 1,
    "name": "Basic Collection",
    "description": "The Basic Collection",
    "image_link": "https://traumwerkdesign.de/images/test_collection.png",
    "sort_order": 0,
    "products": {
        "0": {
            "id": 2,
            "art_no": "021",
            "name": "Testring 1",
            "description": "Ein klassischer Ring",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "1": {
            "id": 3,
            "art_no": "023",
            "name": "Kette Panzer",
            "description": "Eine Panzerkette für Migranten",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "5": {
            "id": 7,
            "art_no": "123456789",
            "name": "Test-Hochzeitsring",
            "description": "Ein weiterer toller Test",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "6": {
            "id": 8,
            "art_no": "CR022",
            "name": "CR022 Solitaire Ring ",
            "description": "Solitaire Ring with 6 Prongs Simple",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "8": {
            "id": 10,
            "art_no": "CB400",
            "name": "CB400 Bracelet with two rings",
            "description": "Bracelet with two rings",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "10": {
            "id": 12,
            "art_no": "CB104",
            "name": "CB104 Bracelet seven stones",
            "description": "CB104 Bracelet seven stones",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "13": {
            "id": 15,
            "art_no": "CB403",
            "name": "CB403 Bracelet with stones",
            "description": "CB403 Bracelet with stones",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "14": {
            "id": 16,
            "art_no": "CB404",
            "name": "CB404 Bracelet with stones",
            "description": "CB404 Bracelet with stones",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "16": {
            "id": 18,
            "art_no": "CE011",
            "name": "CE011 Earstuds plate big",
            "description": "CE011 Earstuds plate big",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "18": {
            "id": 20,
            "art_no": "CE400",
            "name": "CE400 Ear studs horseshoe",
            "description": "CE400 Ear studs horseshoe",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "19": {
            "id": 21,
            "art_no": "CE401",
            "name": "CE401 three stones ear studs",
            "description": "CE401 three stones ear studs",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "22": {
            "id": 24,
            "art_no": "CN124",
            "name": "CN124 Nacklace with pendant baguette",
            "description": "CN124 Nacklace with pendant baguette",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "25": {
            "id": 27,
            "art_no": "CN401",
            "name": "CN401 Necklace with pendant butterfly",
            "description": "CN401 Necklace with pendant butterfly",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        },
        "30": {
            "id": 32,
            "art_no": "CN407",
            "name": "CN407 pendant with stones cross",
            "description": "CN407 pendant with stones cross",
            "image_link": "https://traumwerkdesign.de/images/test_product.png",
            "type":"",
            "\"measurement\"": "measurement",
            "sort_order": 0,
            "collection_id": 1
        }
    }
}

const sampleClientData: ClientData = {
    "company_name": "Traumwerk GmbH",
    "image_link": "https://avatars.githubusercontent.com/u/10000001?v=4"
}

const sampleProductConfig: ProductConfig = {
    "id": 2,
    "collection_id": 1,
    "art_no": "021",
    "name": "Testring 1",
    "description": "Ein klassischer Ring",
    "image_link": "https://traumwerkdesign.de/images/test_product.png",
    "measurements": "7cm * 10cm",
    "sort_order": 0,
    "active": 1,
    "preview_active": 0,
    "created_at": "2024-01-24T22:36:51.000000Z",
    "updated_at": "2024-01-24T22:36:51.000000Z",
    "type":"",
    "variants": [
        {
            "id": 1,
            "art_no": "XYZ",
            "name": "XYZ",
            "model_link": "https://traumwerkdesign.de/models/1234_default.glb",
            "alloys": [
                {
                    "label": "585 Yellow Gold",
                    "name": "585gy",
                    "layer": "Metal01"
                }
            ],
            "stoneconfigs": [
                {
                    "position": "Oben",
                    "layer": "Gem01",
                    "hash": "c571467cd19c79db7ba8eb52e09f7aa458bc529f"
                }
            ]
        }
    ]
}

const sampleStone = {
    "id": 12,
    "art_no": "GIA2427267781-N-050-FSI1",
    "certificate": "GIA2427267781",
    "clarity": "SI1",
    "color": "F",
    "cut": "Good",
    "hue": "0",
    "image_link": null,
    "kind": "Natural",
    "polish": "Excellent",
    "shape": "Round",
    "symmetry": "VeryGood",
    "video_link": null,
    "weight": 0.5,
    "type": "diamond",
    "width": 4.9,
    "length": 4.9,
    "height": 3.2
}

const samplePrice = {
    "price": 339,
    "currency": "EUR"
}

export interface Collection{
    id: number,
    name: string,
    description: string,
    image_link: string,
    sort_order: number,
    products: Record<string, Product>
}

export interface Product{
    id: number,
    art_no: string,
    name: string,
    description: string,
    image_link: string,
    type:string,
    ['"measurement"']: string,
    sort_order: number,
    collection_id: number
}

export interface ClientData{
    company_name: string,
    image_link: string
}

export interface ProductConfig{
    id: number,
    collection_id: number,
    art_no: string,
    name: string,
    description: string,
    image_link: string,
    type:string,
    measurements: string,
    sort_order: number,
    active: number,
    preview_active: number,
    created_at: string,
    updated_at: string,
    variants: Variant[]
}

export interface Variant{
    id: number,
    art_no: string,
    name: string,
    model_link: string,
    alloys: Alloy[],
    stoneconfigs: StoneConfig[]
}

export interface Alloy{
    label: string,
    name: string,
    layer: string
}

export interface StoneConfig{
    position: string,
    layer: string,
    hash: string
}

export interface Stone{
    id: number,
    art_no: string,
    certificate: string,
    clarity: string,
    color: string,
    cut: string,
    hue: string,
    image_link: string,
    kind: string,
    polish: string,
    shape: string,
    symmetry: string,
    video_link: string,
    weight: number,
    type: string,
    width: number,
    length: number,
    height: number
}

export interface Price{
    price: number,
    currency: string
}

export interface SubmitProductPrice{
    productId: number,
    variantId: number,
    alloys: string[],
    stones: {id: number, position: string}[]
}

export interface SubmitProduct extends SubmitProductPrice{
    options: {
        withBox: boolean,
        commissionNo: string,
        comment: string
    }
}
