import { input } from "@inquirer/prompts";

let frase = await input({message:'Digite uma frase: '});
let userChute: number = Number(await input({message:'Quantas palavras você acha que tem na frase? '}));
let separador = await input({message:'Digite o separador de palavras: '});

let numeroPalavras: number = frase.split(' ').length;
let fraseSeparada = frase.split(' ').join(separador);
let acertou: boolean = Boolean(numeroPalavras === userChute);

console.log(`
    A frase digitada foi: ${frase}
    A frase separada ficou: ${fraseSeparada}
    A quantidade de palavras digitadas foi: ${numeroPalavras}
    A quantidade de palavras que você digitou foi: ${userChute}
    Você acertou? ${acertou}
`);