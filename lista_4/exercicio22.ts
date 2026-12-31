import { input } from "@inquirer/prompts";

let email: string = await input({message:'Digite seu e-mail:'});
let senha: string = await input({message:'Digite sua senha:'});

let emailValido: boolean = email.includes('@') && email.indexOf('.') > email.indexOf('@');
let senhaValida: boolean = senha.length >= 8 && !senha.includes(' ');

if(emailValido && senhaValida){
    console.log(`Cadastro válido.`);
}else{
    if(!emailValido){
        console.log(`E-mail inválido.`);
    }
    if(!senhaValida){
        console.log(`Senha inválida.`);
    }
};