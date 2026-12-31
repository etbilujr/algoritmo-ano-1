import { input } from "@inquirer/prompts";

let temperatura: number = Number(await input({message:'Insira a temperatura atual: '}));

if(temperatura>30){
    console.log(`Temperatura elevada: acione a climatização.`)
};
