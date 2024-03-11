interface Option{
    id:number,
    name:string,
}

 export interface Style extends Option {
    image: string;
    price: number;
    model_link: string;
  }
  
  export interface Type {
    styles: Style[];
  }
  
 export interface Shape extends Option {
    incompatible: {
      setting: string[];
    };
    image: string;
    model_link: string;
  }
  
  export interface Setting extends Option{
    images: { [key: string]: string };
    price: number;
    image: string;
  }
  
  export interface Carat extends Option{
    price: number;
  }
  
  export interface Metal extends Option{
    color: string;
    image: string;
    price: number;
  }


  const sampleType = {
    styles: [
      {
        id: 1,
        name: "Traditional Solitaire",
        image: "./design.png",
        price: 525,
        model_link: "Shank/30141-Shank-Cathedral-2mm-4Prong-Basket - Claw Prong SHANK.glb"
      },
      {
        id: 2,
        name: "tht",
        image: "./design.png",
        price: 643,
        model_link: "Shank/30144-Shank-Flat-2mm-HiddenHalo - Round Prong Shank.glb"
      },
     
    ]
  };

const sampleStyle = {
    id: 1,
    name: "Traditional Solitaire",
    image: "./design.png",
    price: 525,
    model_link: "Shank/30141-Shank-Cathedral-2mm-4Prong-Basket - Claw Prong SHANK.glb"
  };
  

  const sampleShape = {
    id: 1,
    name: "Round",
    incompatible: {
      setting: ["Double Halo"]
    },
    image: "shape.png",
    model_link: "Head/30141-Shank-Cathedral-2mm-4Prong-Basket - Claw Prong HEAD.glb"
  };
  

  const sampleSetting = {
    id: 1,
    name: "Classic Prong",
    images: { Round: "r.png", Oval: "shape.png" },
    price: 144
  };
  

  const sampleCarat = {
    id: 2,
    name: "1.50",
    price: 845
  };
  

  const sampleMetal = {
    id: 1,
    name: "14K",
    color: "White Gold",
    image: "gol.jpeg",
    price: 7457
  };


  