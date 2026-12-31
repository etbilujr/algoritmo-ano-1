import {input} from '@inquirer/prompts';

let user: string = await input({message: 'Digite seu nome de usuário: '});
let senha: string = await input({message: 'Digite a senha: '});

let userTamanho: number = user.length;
let senhaTamanho: number = senha.length;

let userMaior: boolean = userTamanho >= 5;
let senhaMaior: boolean = senhaTamanho >= 8;

console.log(`
O usuário tem mais de 5 caracteres? ${userMaior}, tem ${userTamanho} caracteres.
A senha tem mais de 8 caracteres? ${senhaMaior}, tem ${senhaTamanho} caracteres.
`);