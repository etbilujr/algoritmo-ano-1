import { input } from "@inquirer/prompts";

let senha: string = await input({message:'insira sua senha: '});

let senhaTamanho: number = senha.length;
let arrobaExiste: number = senha.indexOf('@') +1;
let espaçoExiste: number = senha.indexOf(' ') +1;

console.log(`
A senha tem pelo menos 8 caracteres? ${Boolean(senhaTamanho>=8)}
A senha tem @? ${Boolean(arrobaExiste)}
A senha tem espaços? ${Boolean(espaçoExiste)}
`);