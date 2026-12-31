import { input } from "@inquirer/prompts";

const frase = await input({ message: "Digite uma frase:" });
const fraseModificada = frase.split(" ").join("-");

console.log(fraseModificada);