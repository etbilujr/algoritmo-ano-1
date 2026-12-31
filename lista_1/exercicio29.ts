//Leia o nome do passageiro, a origem, o destino, a data, o horário e o número do assento. 
// Monte uma string que represente um bilhete de embarque em um quadro textual com 
// largura fixa e informações alinhadas.

import {input} from '@inquirer/prompts';

let nome = await input({ message: 'Digite o nome do passageiro: ' });
let origem = await input({ message: 'Digite a origem: ' });
let destino = await input({ message: 'Digite o destino: ' });
let data = await input({ message: 'Digite a data (dd/mm/aaaa): ' });
let horario = await input({ message: 'Digite o horário (hh:mm): ' });
let assento = await input({ message: 'Digite o número do assento: ' });

const bilhete = `
┌-----------------------------------------┐
|Nome   :     ${nome}|
|Origem :                     ${origem}|
|Destino:                         ${destino}|
|Data   :                       ${data}|
|Horário:                            ${horario}|
|Assento:                               ${assento}|
└-----------------------------------------┘
`;

console.log(bilhete);