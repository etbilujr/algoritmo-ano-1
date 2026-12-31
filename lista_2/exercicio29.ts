import { input } from "@inquirer/prompts";

let nomePassageiro = await input({ message: "Digite o nome do passageiro:" });
let origem = await input({ message: "Digite a origem do voo:" });
let destino = await input({ message: "Digite o destino do voo:" });
let data = await input({ message: "Digite a data do voo (DD/MM/AAAA):" });
let horario = await input({ message: "Digite o horário do voo (HH:MM):" });
let assento = await input({ message: "Digite o número do assento:" });

let largura = 24+Math.max(
  nomePassageiro.length,
  origem.length,
  destino.length,
  data.length,
  horario.length,
  assento.length
);
let bordaSuperior = "=".repeat(largura);
let bordaInferior = bordaSuperior;

let bilhete = `| Nome do Passageiro: ${nomePassageiro.padEnd(largura - 22)} |
| Origem            : ${origem.padEnd(largura - 22)} |
| Destino           : ${destino.padEnd(largura - 22)} |
| Data              : ${data.padEnd(largura - 22)} |
| Horário           : ${horario.padEnd(largura - 22)} |
| Assento           : ${assento.padEnd(largura - 22)} |`;
console.log(bordaSuperior);
console.log(bilhete);
console.log(bordaInferior);