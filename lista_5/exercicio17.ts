import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de pedidos a analisar: " }));

    if (quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

let total = 0;
let maiorValor = 0;
let codigoMaior = 0;
let validos = 0;

for (let i = 1; i <= quantidade; i++) {
    const codigo = Number(await input({ message: `Digite o código do pedido ${i} (0 para encerrar): ` }));

    if (codigo === 0) {
        console.log("Leitura encerrada pelo código 0.");
        break;
    }

    if (isNaN(codigo)) {
        console.log("Aviso: código inválido, pedido desconsiderado.");
        continue;
    }

    const valor = Number(await input({ message: `Digite o valor do pedido ${i}: ` }));

    if (valor <= 0) {
        console.log("Aviso: valor inválido, pedido desconsiderado.");
        continue;
    }

    validos++;
    total += valor;

    if (valor > maiorValor) {
        maiorValor = valor;
        codigoMaior = codigo;
    }
}

console.log("\n===== RESUMO =====");

if (validos > 0) {
    console.log(`Pedidos válidos: ${validos}`);
    console.log(`Código do pedido mais caro: ${codigoMaior} (R$ ${maiorValor.toFixed(2)})`);
    console.log(`Total dos pedidos válidos: R$ ${total.toFixed(2)}`);
} else {
    console.log("Nenhum pedido válido foi lido.");
}