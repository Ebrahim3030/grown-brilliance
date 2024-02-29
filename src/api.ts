interface Style {
    id: number;
    name: string;
    incompatible: {
        settings: string[];
    };
    image: string;
    price: number;
    model_link: string;
}

interface Type {
    type: string;
    styles: Style[];
}


interface Shape {
    id: number;
    name: string;
    incompatible: {
        settings: string[];
    };
    image: string;
    model_link: string;
}

interface Setting {
    id: number;
    name: string;
    incompatible: {
        styles: string[];
        shapes: string[];
    };
    images: {
        [key: string]: string; 
    };
    price: number;
}


interface Carat {
    id: number;
    name: string;
    price: number;
}

interface Metal {
    id: number;
    name: string;
    color?: string; 
    image: string;
    price: number;
}