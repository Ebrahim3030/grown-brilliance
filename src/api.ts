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




  