import {input} from '@inquirer/prompts';

let altura : number = Number(await input({ message: 'Digite a altura do retangulo: '}));
let largura : number = Number(await input({ message: 'Digite a largura do retangulo: '}));

if (altura != largura) {
    console.log('A área do retângulo é: ' + (altura * largura) + ' e o perímetro do retângulo é: ' + (2 * (altura + largura)));
} else {
    console.log('Isto é um quadrado!!!!!!!!! •`_´•');
}