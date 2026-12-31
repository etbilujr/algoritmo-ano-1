import { input } from "@inquirer/prompts";

let idade: number = Number(await input({message:'Digite sua idade: '}));
if(idade>=16){
    console.log(`pode votar`)
}
else{
    console.log(`não pode votar`)
};