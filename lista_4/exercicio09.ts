import { input } from "@inquirer/prompts";

let velocidade:number = Number(await input({message:'Insira a velocidade em km/h: '}));

if(velocidade>80){
    console.log(`Infração grave.`)
}
else if(velocidade<=60){
    console.log(`Dentro do limite.`)
}
else{
    console.log(`Infração leve.`)
}