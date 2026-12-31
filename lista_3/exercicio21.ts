import { input } from "@inquirer/prompts";

let real:number = Number(await input({message:'Insira o valor em Real (BRL): '}));
let euroCota:number = Number(await input({message:'Insira a cotação do Euro (EUR): '}));
let dolarCota:number = Number(await input({message:'Insira a cotação em Dolar (USD): '}));
let librasCota:number = Number(await input({message:'Insira a cotação em Libras (GPB): '}));

console.log(`
Euro = ${euroCota*real}
Dolar = ${dolarCota*real}
Libras = ${librasCota*real}
`);