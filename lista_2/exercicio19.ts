import { input } from "@inquirer/prompts";

let data: string = await input({message:'Digite uma data no formato dd/mm/aaaa: '});
let partes = data.split('/');
let dataErrada = partes.reverse().join('/');

console.log(`Data no formato aaaa/mm/dd: ${dataErrada}`);