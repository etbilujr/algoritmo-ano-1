import { input } from "@inquirer/prompts";

let user:string = String(await input({message:'Insira seu usuário: '}));
let senha:string = String(await input({message:'Insira sua senha: '}));

if(senha=='1234' && user=='admin'){
    console.log('Credenciais válidas.')
}
else{
    console.log('Credenciais inválidas.')
};