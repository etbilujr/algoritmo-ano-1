import { input } from "@inquirer/prompts";

let palavra1: string = await input ({message:'Primeira palavra: '});
let palavra2: string = await input ({message:'Segunda palavra: '});

console.log (`${palavra1} tem ${palavra1.length} e ${palavra2} tem ${palavra2.length} caracteres`)

