
export function handleScroll(divName: string, width: number) {
        const styleDiv = document.getElementById(divName)!;
        console.log(styleDiv)
        styleDiv.scrollBy({
            left: width,
            behavior: "smooth"
        });
       
 
}