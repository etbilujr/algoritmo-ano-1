import { input } from "@inquirer/prompts";

let dataCompleta = await input({message:'Insira a data no formato aaaa-mm-dd: '});
let ano = dataCompleta.slice(0,4);
let mes = dataCompleta.slice(5,7);
let dia = dataCompleta.slice(8,10);

console.log(`${ano}
${mes}
${dia}`);