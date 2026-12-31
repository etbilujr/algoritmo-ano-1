import { input } from "@inquirer/prompts";

let saldo: number = Number(await input ({message:'Insira seu saldo atual: R$ '}));
let saque: number = Number(await input({message:'Insira o valo do saque: R$ '}));
let senha: number = Number(await input({message:'Digite sua senha númerica: '}));
let senhaRep: number = Number(await input({message:'Repita a mesma senha: '}));

let senhaCorreta:boolean = Boolean( senha == senhaRep);

if(senhaCorreta == false){
    console.log(`Senha incorreta.`)
}
if(saldo<saque){
    console.log(`Saldo insuficiente.`)
}
if(senhaCorreta && saldo>=saque){
    console.log(`Saque autorizado.`)
}