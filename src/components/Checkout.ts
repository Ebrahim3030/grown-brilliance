
export async function checkout(id:number){
    const dateDaiv=document.getElementById("checkout-date") as any
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); 
    const day = String(today.getDate()).padStart(2, '0'); 
    
    dateDaiv.innerHTML = `${year}-${month}-${day}`;
    const variantDaiv=document.getElementById("checkout-variant") as HTMLElement
    const metalDaiv=document.getElementById("checkout-metal") as HTMLElement
    const stoneDaiv=document.getElementById("checkout-stone") as HTMLElement
    const colorDaiv=document.getElementById("checkout-colour") as HTMLElement
    const clarityDaiv=document.getElementById("checkout-clarity") as HTMLElement
    const cutDaiv=document.getElementById("checkout-cut") as HTMLElement
    const polishDaiv=document.getElementById("checkout-polish") as HTMLElement
    const symmetryDaiv=document.getElementById("checkout-symmetry") as HTMLElement

    const data = await (await fetch(`https://traumwerkdesign.de/api/getProductConfig/${id}`)).json()
    const variant = data.data.variants[0]
    variantDaiv.innerHTML=variant.name
    metalDaiv.innerHTML=variant.alloys[0].label
    if (variant.stoneconfigs.length>0){

       const hash=variant.stoneconfigs[0].hash;
       
       const data2 = await (await fetch(`https://traumwerkdesign.de/api/getStones/${hash}`)).json()
       const stone = data2.data[0];
       stoneDaiv.innerHTML=stone.type;
       colorDaiv.innerHTML=stone.color;
        clarityDaiv.innerHTML=stone.clarity;
        cutDaiv.innerHTML=stone.cut;
        polishDaiv.innerHTML=stone.polish;
        symmetryDaiv.innerHTML=stone.symmetry

      



}



}
export function showCheckout(){
    const sf=document.getElementById("cart") as HTMLElement
    sf.addEventListener("click",()=>{
        document.getElementById("checkout-layer")!.style.display="flex"
        const anana=document.getElementById("checkout-close") as HTMLElement
        anana.addEventListener("click",()=>{
     
                document.getElementById("checkout-layer")!.style.display="none"
        
            
        
        })

    })
  
}


