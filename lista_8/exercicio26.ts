import { lerInteiro, lerNumero, lerTexto } from "./entrada.js";
import { calcularSubtotal } from "./matematica.js";
import { gerarBarra } from "./indicadores.js";

function validarDados(preco: number, quantidade: number, estoque: number): boolean {
    if (!Number.isFinite(preco) || preco < 0) {
        return false;
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        return false;
    }

    if (!Number.isInteger(estoque) || estoque < 0) {
        return false;
    }

    return true;
}

const cliente = await lerTexto("Digite o nome do cliente: ");
const orcamento = await lerNumero("Digite o orçamento: ", 0, Infinity);
const quantidadeItens = await lerInteiro("Digite a quantidade de itens: ", 1, Infinity);

const linhas: string[][] = [];
let orcamentoRestante = orcamento;
let totalAprovado = 0;
let maiorNome = 4;

for (let i = 0; i < quantidadeItens; i++) {
    const item = await lerTexto(`Digite o nome do item ${i + 1}: `);
    let preco = 0;
    let quantidade = 0;
    let estoque = 0;

    while (true) {
        preco = Number(await lerTexto(`Preço de "${item}": `));
        quantidade = Number(await lerTexto(`Quantidade de "${item}": `));
        estoque = Number(await lerTexto(`Estoque de "${item}": `));

        if (!validarDados(preco, quantidade, estoque)) {
            console.log("Erro: preço finito não negativo, quantidade inteira positiva e estoque inteiro não negativo. Tente novamente.");
            continue;
        }
        break;
    }

    const subtotal = calcularSubtotal(preco, quantidade);
    let situacao = "";

    if (quantidade > estoque) {
        situacao = "Sem estoque";
    } else {
        if (subtotal > orcamentoRestante) {
            situacao = "Acima do orçamento";
        } else {
            situacao = "Aprovado";
            orcamentoRestante -= subtotal;
            totalAprovado += subtotal;
        }
    }

    if (item.length > maiorNome) {
        maiorNome = item.length;
    }

    linhas.push([item, `R$ ${subtotal.toFixed(2)}`, situacao]);
}

console.log(`\nCliente: ${cliente}`);
console.log(`╔${gerarBarra(maiorNome + 2, "═")}╦${gerarBarra(14, "═")}╦${gerarBarra(20, "═")}╗`);
console.log(`║ ${"Item".padEnd(maiorNome)} ║ ${"Subtotal".padEnd(12)} ║ ${"Situação".padEnd(18)} ║`);
console.log(`╠${gerarBarra(maiorNome + 2, "═")}╬${gerarBarra(14, "═")}╬${gerarBarra(20, "═")}╣`);

for (let i = 0; i < linhas.length; i++) {
    console.log(`║ ${linhas[i][0].padEnd(maiorNome)} ║ ${linhas[i][1].padEnd(12)} ║ ${linhas[i][2].padEnd(18)} ║`);
}

console.log(`╚${gerarBarra(maiorNome + 2, "═")}╩${gerarBarra(14, "═")}╩${gerarBarra(20, "═")}╝`);

console.log("\n===== RESUMO =====");
console.log(`Total aprovado: R$ ${totalAprovado.toFixed(2)}`);
console.log(`Orçamento restante: R$ ${orcamentoRestante.toFixed(2)}`);
