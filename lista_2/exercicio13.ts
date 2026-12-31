import { input } from "@inquirer/prompts";

let nome: string = await input ({message:'Digite seu primeiro nome: '});
let sobrenome: string = await input ({message:'Digite seu sobrenome: '});
let ano: number = Number(await input({message:'Digite em que ano nasceu: '}));

let identificador = [nome.trim().toLocaleLowerCase(),sobrenome.trim().toLocaleLowerCase(),ano];

console.log(`${identificador.join(".")}`);