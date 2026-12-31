import { input } from "@inquirer/prompts";

let placa: string = await input({message:'Digite a placa no formato antigo (ABC-1234): '});
let letras = placa.slice(0,3);
let numeros = placa.slice(4,8);

console.log(`letras: ${letras}
números: ${numeros}`);