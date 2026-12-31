import { input } from "@inquirer/prompts";

let metros: number = Number(await input({message:'Insira a medida em metros: '}));

console.log(`
Quilômetros : ${metros/1000} Km
Centímetros : ${metros*100} cm
milímetros  : ${metros*1000} mm
`);