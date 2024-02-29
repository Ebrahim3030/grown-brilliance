export function handleIncompatiblity(incompatibility: any[],allDivs:any[],name:string) {
    allDivs.forEach(div => {
    if( div.style.opacity = '0.2')
    div.style.opacity = '1';
    div.style.pointerEvents = 'auto';
  });

  incompatibility.forEach(incompatible => {
   allDivs.forEach(div => {
      let divName = div.querySelector(name)! as HTMLElement;
      if (divName.innerHTML === incompatible) {
        div.style.opacity = '0.2';
        div.style.pointerEvents = 'none';
      }
    });
  });
}
