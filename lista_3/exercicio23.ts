import { input } from "@inquirer/prompts";

let populacao: number = Number(await input({message:'Insira a população da cidade: '}));
let area: number = Number(await input({message:'Insira a área da cidade em km²: '}));
let densidade: number = populacao / area;

console.log(`Densidade demográfica: ${densidade.toFixed(2)} habitantes/km²`);