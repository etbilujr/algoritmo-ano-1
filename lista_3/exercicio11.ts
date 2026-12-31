import {input} from '@inquirer/prompts';

let num1 = await input({message: 'Digite o primeiro número:'});
let numofc = parseInt(num1);

console.log(`O número digitado foi: ${numofc} e seu dobro é: ${numofc * 2}.`);