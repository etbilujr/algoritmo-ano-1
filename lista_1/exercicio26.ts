//Leia nome, idade, cidade e estado de uma pessoa. Construa uma única string com o formato 
// Nome, idade anos - cidade/UF, usando template strings.

import { input }from "@inquirer/prompts";

let nome : string = await input ({message: 'Digite seu nome:' });
let idade : string = await input ({message: 'Digite sua idade: '});
let cidade : string = await input ({message: 'Cidade onde mora: '});
let estado : string = await input ({message:'Sigla estado onde mora (exemplo: DF):' });

console.log (`${nome}, ${idade} anos, ${cidade}/${estado}`);