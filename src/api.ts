interface Option{
    id:number,
    name:string,
}

 export interface Style extends Option {
    image: string;
    price: number;
    model_link: string;
  }
  
  export interface Type extends Option {
    styles: Style[];
  }
  
 export interface Shape extends Option {
    incompatible?: {
      setting: string[];
    };
    image: string;
    model_link: string;
  }
  
  export interface Setting extends Option{
    images: { [key: string]: string };
    price: number;
  }
  
  export interface Carat extends Option{
    price: number;
  }
  
  export interface Metal extends Option{
    color: string;
    image: string;
    price: number;
  }


 const sampleType:Type={
    "id":1,
    "name":"MOST POPULAR",
    "styles": [
        {
            "id": 1,
            "name": "Traditional Solitaire",
            "image": "./design.png",
            "price": 525,
            "model_link": "Shank/30141-Shank-Cathedral-2mm-4Prong-Basket - Claw Prong SHANK.glb"
        }
    ]
 }
  const sampleStyle: Style = {
    "id": 1,
    "name": "Traditional Solitaire",
    "image": "./design.png",
    "price": 525,
    "model_link": "Shank/30141-Shank-Cathedral-2mm-4Prong-Basket - Claw Prong SHANK.glb"
  };
  

const sampleShape: Shape = {
    "id": 1,
    "name": "Round",
    "incompatible": {
        "setting": ["Double Halo"]
    },
    "image": "shape.png",
    "model_link": "Head/30141-Shank-Cathedral-2mm-4Prong-Basket - Claw Prong HEAD.glb"
};
  

 const sampleSetting: Setting = {
    "id": 1,
    "name": "Classic Prong",
    "images": { "Round": "r.png", "Oval": "shape.png" },
    "price": 144
};
  

  const sampleCarat:Carat = {
    "id": 2,
    "name": "1.50",
    "price": 845
  };
  

  const sampleMetal:Metal = {
    "id": 1,
    "name": "14K",
    "color": "White Gold",
    "image": "gol.jpeg",
    "price": 7457
  };


  