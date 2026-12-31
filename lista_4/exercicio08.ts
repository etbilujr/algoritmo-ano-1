import { input } from "@inquirer/prompts";

let nota1:number = Number(await input({message:'Insirira sua primeira nota: '}));
let nota2:number = Number(await input({message:'Insirira sua segunda nota: '}));
let nota3:number = Number(await input({message:'Insirira sua terceira nota: '}));

let media:number = (nota1+nota2+nota3)/3

if(media>=7){
    console.log(`Você esta aprovado com média ${media}`)
}
else if(media<4){
    console.log(`Você esta reprovado com média ${media}`)
}
else{
    console.log(`Recupereção com média ${media}`)
};