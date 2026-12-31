import {input} from '@inquirer/prompts';

let altura: number = Number(await input({message:'Digite sua altura em metro:'}));
let peso: number = Number(await input({message:'Digite seu peso em Kg: '}));

if (altura <= 0 || peso <= 0) {
    console.log("Altura e peso devem ser maiores que zero.");
} else {
    let imc: number = peso / (altura * altura);
    if (imc < 18.5) {
        console.log("Abaixo do peso.");
    } else if (imc < 25) {
        console.log("Peso adequado.");
    } else if (imc < 30) {
        console.log("Sobrepeso.");
    } else {
        console.log("Obesidade.");
    }
}