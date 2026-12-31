import { input } from "@inquirer/prompts";

let nota: number = Number(await input({message:'Insira sua nota final: '}));
if(nota>=7){
    console.log(`Aprovado.`)
}
else{
    console.log(`Reprovado.`)
}