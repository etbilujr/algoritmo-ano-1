import { input } from "@inquirer/prompts";

let cidade: string = await input ({message:'Digite o nome da cidade: '});

console.log (`Letras maiúsculas ${cidade.toUpperCase()} e minúsculas ${cidade.toLowerCase()}`);