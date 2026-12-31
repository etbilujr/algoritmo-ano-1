import { input } from "@inquirer/prompts";

let idade:number = Number(await input({message:'Insira sua idade: '}));

if(idade<=11){
    console.log('Criança.')
}
else if(idade>=12 && idade<=17){
    console.log('Adolescente.')
}
else if(idade>=18 && idade<=59){
    console.log('Adulto.')
}
else{
    console.log('Idoso.')
}