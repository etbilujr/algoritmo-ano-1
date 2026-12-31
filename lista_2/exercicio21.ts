import { input } from "@inquirer/prompts";

let nomeArquivo = await input({message:'Insira o nome do arquivo: '});
let ext = nomeArquivo.lastIndexOf(".");

console.log(`
    Nome do arqivo: ${nomeArquivo.slice(0,ext)}
    Extensão do arquivo: ${nomeArquivo.slice(ext)}
`);