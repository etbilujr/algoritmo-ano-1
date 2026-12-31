import { input } from "@inquirer/prompts";

let dia: number = Number(await input({message:'Insira o dia (dd): '}));
let mes: number = Number(await input({message:'Insira o mês (mm): '}));
let ano: number =  Number(await input({message:'Insira o ano(aaaa): '}));

let data = [dia,mes,ano].join("/");

if(mes > 0 && mes < 13){
        if(dia > 0 && dia < 32){
            console.log(`A data ${data} é válida.`)
        }
    }
else(
    console.log(`A data ${data} não é válida.`)
);