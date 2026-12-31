import { input } from "@inquirer/prompts";

let num1: number = Number(await input({message:'Digite o primeiro número: '}))
let num2: number = Number(await input({message:'Digite o segundo número: '}))

if(num1>num2){
    console.log(`O primeiro número é maior.`)
}
else if(num1<num2){
    console.log(`O segundo número é maior.`)
}
else{
    console.log(`Eles são iguais.`)
}