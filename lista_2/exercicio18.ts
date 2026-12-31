import { input } from "@inquirer/prompts";

let numero: string = await input({message:'Insira seu número: '});
let soNumeros = numero.replace(" ","").replace("(","").replace(")","").replace("-","");

console.log(soNumeros);