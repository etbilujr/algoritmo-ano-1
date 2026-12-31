import { input } from "@inquirer/prompts";
import { lerBooleano, lerInteiro, lerNumero, lerTexto } from "./entrada.js";
import { normalizarNome, validarEmail } from "./texto.js";
import { aplicarDesconto, calcularSubtotal } from "./matematica.js";
import { calcularMedia, somar } from "./colecoes.js";
import { somarColuna, somarLinha } from "./matrizes.js";
import { atualizarEstoque, precisaReposicao } from "./estoque.js";
import { calcularPercentual, calcularVariacao } from "./financeiro.js";
import { classificarDesempenho, gerarBarra } from "./indicadores.js";
import { classificarSituacaoEstoque, montarBarras, montarTabela } from "./painel.js";

const responsavel = normalizarNome(await lerTexto("Digite o nome do responsável: "));
let email = "";

while (true) {
    email = (await input({ message: "Digite o e-mail do responsável: " })).trim();

    if (!validarEmail(email)) {
        console.log("Erro: e-mail inválido. Tente novamente.");
        continue;
    }
    break;
}

const quantidade = await lerInteiro("Digite a quantidade de produtos: ", 1, Infinity);
const periodos = await lerInteiro("Digite a quantidade de períodos (mínimo 2): ", 2, Infinity);

const nomes: string[] = [];
const precos: number[] = [];
const estoques: number[] = [];
const minimos: number[] = [];
const metas: number[] = [];
const ativos: boolean[] = [];

for (let p = 0; p < quantidade; p++) {
    console.log(`\n--- Produto ${p + 1} ---`);
    const nome = normalizarNome(await lerTexto("Nome: "));

    nomes.push(nome);
    precos.push(await lerNumero(`Preço unitário de ${nome}: `, 0, Infinity));
    estoques.push(await lerInteiro(`Estoque inicial de ${nome}: `, 0, Infinity));
    minimos.push(await lerInteiro(`Estoque mínimo de ${nome}: `, 0, Infinity));
    metas.push(await lerInteiro(`Meta por período de ${nome} (positiva): `, 1, Infinity));
    ativos.push(await lerBooleano(`${nome} está ativo? (true/false): `));
}

const vendas: number[][] = [];

for (let p = 0; p < quantidade; p++) {
    const linha: number[] = [];

    if (!ativos[p]) {
        console.log(`\n${nomes[p]} está inativo: todas as vendas serão 0.`);

        for (let t = 0; t < periodos; t++) {
            linha.push(0);
        }

        vendas.push(linha);
        continue;
    }

    console.log(`\n--- Vendas de ${nomes[p]} ---`);

    for (let t = 0; t < periodos; t++) {
        while (true) {
            const venda = await lerInteiro(`Vendas do período ${t + 1}: `, 0, Infinity);

            if (venda > estoques[p]) {
                console.log(`Erro: venda maior que o estoque (${estoques[p]}). Tente novamente.`);
                continue;
            }

            if (venda > 0) {
                try {
                    estoques[p] = atualizarEstoque(estoques[p], "S", venda);
                } catch (erro) {
                    if (erro instanceof RangeError) {
                        console.log(`Erro: ${erro.message} Tente novamente.`);
                        continue;
                    }
                    throw erro;
                }
            }

            linha.push(venda);
            break;
        }
    }

    vendas.push(linha);
}

const desconto = await lerNumero("\nDigite o desconto (0 a 100): ", 0, 100);

const receitas: number[][] = [];

for (let p = 0; p < quantidade; p++) {
    const linha: number[] = [];

    for (let t = 0; t < periodos; t++) {
        try {
            const subtotal = calcularSubtotal(precos[p], vendas[p][t]);
            linha.push(aplicarDesconto(subtotal, desconto));
        } catch (erro) {
            if (erro instanceof RangeError) {
                console.log(`${nomes[p]}, período ${t + 1}: ${erro.message} Receita considerada 0.`);
                linha.push(0);
            } else {
                throw erro;
            }
        }
    }

    receitas.push(linha);
}

try {
    const unidadesProduto: number[] = [];
    const receitaProduto: number[] = [];
    const unidadesPeriodo: number[] = [];
    const receitaPeriodo: number[] = [];

    for (let p = 0; p < quantidade; p++) {
        unidadesProduto.push(somarLinha(vendas, p));
        receitaProduto.push(somarLinha(receitas, p));
    }

    for (let t = 0; t < periodos; t++) {
        unidadesPeriodo.push(somarColuna(vendas, t));
        receitaPeriodo.push(somarColuna(receitas, t));
    }

    const totalReceitas = somar(receitaPeriodo);
    const mediaReceitas = calcularMedia(receitaPeriodo);

    const linhasTabela: string[][] = [];
    const linhasBarras: string[][] = [];
    let produtosAtivos = 0;

    for (let p = 0; p < quantidade; p++) {
        let estado = "Inativo";
        let percentualTexto = "-";
        let classificacao = "-";

        const repor = precisaReposicao(estoques[p], minimos[p]);
        const alerta = classificarSituacaoEstoque(estoques[p], repor);

        if (ativos[p]) {
            produtosAtivos++;
            estado = "Ativo";

            const percentual = calcularPercentual(unidadesProduto[p], metas[p] * periodos);
            let simbolos = Math.floor(percentual / 10);

            if (simbolos > 20) {
                simbolos = 20;
            }

            percentualTexto = `${percentual.toFixed(1)}%`;
            classificacao = classificarDesempenho(percentual);
            linhasBarras.push([nomes[p], gerarBarra(simbolos, "▓"), percentualTexto]);
        }

        linhasTabela.push([
            nomes[p],
            estado,
            String(estoques[p]),
            alerta,
            String(unidadesProduto[p]),
            `R$ ${receitaProduto[p].toFixed(2)}`,
            percentualTexto,
            classificacao
        ]);
    }

    console.log("\n===== RESPONSÁVEL =====");
    const quadro = montarTabela(["Responsável", "E-mail"], [[responsavel, email]]);
    for (let i = 0; i < quadro.length; i++) {
        console.log(quadro[i]);
    }

    console.log("\n===== PRODUTOS =====");
    const tabela = montarTabela(
        ["Produto", "Estado", "Estoque final", "Alerta", "Vendidas", "Receita líquida", "% da meta", "Classificação"],
        linhasTabela
    );
    for (let i = 0; i < tabela.length; i++) {
        console.log(tabela[i]);
    }

    console.log("\n===== TOTAIS POR PERÍODO =====");
    for (let t = 0; t < periodos; t++) {
        console.log(`Período ${t + 1}: ${unidadesPeriodo[t]} unidade(s) | receita R$ ${receitaPeriodo[t].toFixed(2)}`);
    }

    console.log("\n===== RESUMO =====");
    console.log(`Total das receitas dos períodos: R$ ${totalReceitas.toFixed(2)}`);
    console.log(`Média das receitas dos períodos: R$ ${mediaReceitas.toFixed(2)}`);

    console.log("\n===== VARIAÇÃO DA RECEITA ENTRE PERÍODOS =====");

    if (totalReceitas === 0) {
        console.log("Todas as receitas são zero: variações não calculadas.");
    } else {
        for (let t = 1; t < periodos; t++) {
            try {
                const variacao = calcularVariacao(receitaPeriodo[t - 1], receitaPeriodo[t]);
                console.log(`Período ${t} para ${t + 1}: ${variacao.toFixed(2)}%`);
            } catch (erro) {
                if (erro instanceof RangeError) {
                    console.log(`Período ${t} para ${t + 1}: ${erro.message}`);
                } else {
                    throw erro;
                }
            }
        }
    }

    console.log("\n===== PRODUTO(S) ATIVO(S) COM MAIOR RECEITA =====");

    if (produtosAtivos === 0) {
        console.log("Não há produtos ativos.");
    } else {
        let maior = -1;

        for (let p = 0; p < quantidade; p++) {
            if (ativos[p] && receitaProduto[p] > maior) {
                maior = receitaProduto[p];
            }
        }

        const melhores: string[] = [];

        for (let p = 0; p < quantidade; p++) {
            if (ativos[p] && Math.abs(receitaProduto[p] - maior) < 0.000001) {
                melhores.push(nomes[p]);
            }
        }

        console.log(`${melhores.join(", ")} (R$ ${maior.toFixed(2)})`);

        console.log("\n===== BARRAS DE DESEMPENHO (▓ = 10 pontos percentuais, máximo 20) =====");
        const barras = montarBarras(linhasBarras);
        for (let i = 0; i < barras.length; i++) {
            console.log(barras[i]);
        }
    }
} catch (erro) {
    if (erro instanceof RangeError) {
        console.log(`Erro: ${erro.message}`);
    } else {
        throw erro;
    }
}
