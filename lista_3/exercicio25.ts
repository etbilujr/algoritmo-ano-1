import { input } from "@inquirer/prompts";

let dia:number = Number(await input({message:'Insira o dia: '}));
let mes:number = Number(await input({message:'Insira o mês: '}));
let ano:number = Number(await input({message:'Insira o ano: '}));

let diaCerto:boolean = dia >= 1 && dia <= 31;
let mesCerto:boolean = mes >= 1 && mes <= 12;
let anoCerto:boolean = ano >= 1;

console.log(`
Dia: ${diaCerto};
Mês: ${mesCerto};
Ano: ${anoCerto};
`);