import { input } from "@inquirer/prompts";

let num: number = Number(await input({message:'Digite um número inteiro: '}));

if(num%2 === 0){
    console.log(`É par.`)
}
else{
    console.log(`É ímpar.`)
};