import { input } from "@inquirer/prompts";

let fraseOG: string = await input ({message:'Insira o texto que deseja corrigir: '})

console.log(`
O texto original ${fraseOG} tem ${fraseOG.length} caracteres.
Esta é a versão corrigida: ${fraseOG.trim()}
`)