import incompatible from "../incompatibility.json"


export function handleIncompatiblity(button: any) {


  console.log(button.id)
  
  // if (button.incompatible) {
  //   let incompatibleKeys = Object.keys(button.incompatible);
  //   let incompatibleValues = Object.values(button.incompatible);
  //   incompatibleKeys.forEach((key, index) => {
  //     const incompatibleButtons: any[] = incompatibleValues[index] as any[];
  //     const Buttons = Array.from(document.querySelectorAll(`.${key}-option`));
  //     deactivateIncompatibleButtons(
  //       incompatibleButtons,
  //       Buttons,
  //       `.${key}-name`
  //     );
  //   });
  // }
}












// function deactivateIncompatibleButtons(
//   incompatibility: any[],
//   allDivs: any[],
//   name: string
// ) {
//   allDivs.forEach((div) => {
//     div.classList.remove("deactivate-button");
//     div.classList.add("activate-button");
//   });

//   incompatibility.forEach((incompatible) => {
//     allDivs.forEach((div) => {
//       let divName = div.querySelector(name)! as HTMLElement;
//       if (divName) {
//         if (divName.innerHTML === incompatible) {
//           div.classList.remove("activate-button");
//           div.classList.add("deactivate-button");
//         }
//       }
//     });
//   });
// }
