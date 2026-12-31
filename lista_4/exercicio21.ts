import { input } from "@inquirer/prompts";

let lado1: number = Number(await input({message:'Digite o valor do primeiro lado do triângulo:'}));
let lado2: number = Number(await input({message:'Digite o valor do segundo lado do triângulo:'}));
let lado3: number = Number(await input({message:'Digite o valor do terceiro lado do triângulo:'}));

if (lado1 <= 0 || lado2 <= 0 || lado3 <= 0) {
    console.log("Os valores dos lados devem ser positivos.");
} else if (lado1 + lado2 <= lado3 || lado1 + lado3 <= lado2 || lado2 + lado3 <= lado1) {
    console.log("Os valores dos lados não formam um triângulo.");
} else {
    if (lado1 === lado2 && lado2 === lado3) {
        console.log("O triângulo é equilátero.");
    } else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
        console.log("O triângulo é isósceles.");
    } else {
        console.log("O triângulo é escaleno.");
    }
}