import { input } from "@inquirer/prompts";

let nomeUsuario = await input({ message: "Digite o nome do usuário:" });
let senha = await input({ message: "Digite a senha do usuário:" });
let email = await input({ message: "Digite o e-mail do usuário:" });
let dataAcesso = await input({ message: "Digite a data de acesso (DD/MM/AAAA):" });

// Validação da senha aqui até....
let senhaMascarada = "*".repeat(senha.length);
let senhaValida: boolean = senha.length >= 8;
// Validação do nome de usuário aqui até....
let nomeValido: boolean = nomeUsuario.length > 0;
// Validação do e-mail aqui até....
let arrobaIndex: number = email.indexOf('@');
let pontoIndex: number = email.indexOf('.');

let arrobaExiste: number = arrobaIndex +1;
let depois: boolean = Boolean(arrobaIndex<pontoIndex);

let emailValido: boolean = Boolean(arrobaExiste && depois);

let largura = 23 + Math.max(
  nomeUsuario.length,
  senhaMascarada.length,
  email.length,
  dataAcesso.length
);

let bordaSuperior = "+" + "-".repeat(largura) + "+";
let bordaInferior = bordaSuperior;

let relatorio = `| Nome do Usuário: ${nomeUsuario.padEnd(largura - 19)} |
| Senha          : ${senhaMascarada.padEnd(largura - 19)} |
| A senha é válida? ${senhaValida.toString().padEnd(largura - 20)} |
| E-mail         : ${email.padEnd(largura - 19)} |
| O e-mail é válido? ${emailValido.toString().padEnd(largura - 21)} |
| Data de Acesso : ${dataAcesso.padEnd(largura - 19)} |`;

console.log(bordaSuperior);
console.log(relatorio);
console.log(bordaInferior);