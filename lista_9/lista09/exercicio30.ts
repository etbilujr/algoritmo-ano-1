import { lerLinha } from "./entrada.js";
import { lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { gerarCsv, lerCsv } from "./csv.js";
import { ErroDados, validarBooleano, validarInteiro, validarNumero } from "./validacao.js";
import { normalizarNome, nomesUnicos } from "./nomes.js";
import { atualizarEstoque, precisaReposicao } from "./estoque.js";
import { calcularPercentual, calcularSubtotal } from "./vendas.js";
import { somarColuna, somarLinha } from "./matrizes.js";
import { classificarProduto, gerarBarra } from "./painel.js";
import { montarTabela } from "./tabela.js";
import { cabecalhoRelatorio, montarLinhasRelatorio, produtosComMaiorReceita, totaisPorPeriodo } from "./relatorio.js";

function localizar(lista: string[], nome: string): number {
    for (let i = 0; i < lista.length; i++) {
        if (lista[i] === nome) {
            return i;
        }
    }

    return -1;
}

function exigirUnicos(nomes: string[], origem: string): void {
    if (nomesUnicos(nomes)) {
        return;
    }

    for (let i = 0; i < nomes.length; i++) {
        for (let j = i + 1; j < nomes.length; j++) {
            if (nomes[i] === nomes[j]) {
                throw new ErroDados(`${origem}: o produto "${nomes[i]}" aparece mais de uma vez (linhas ${i + 2} e ${j + 2}).`);
            }
        }
    }
}

function comOrigem(erro: unknown, origem: string, linha: number): never {
    if (erro instanceof ErroDados) {
        throw new ErroDados(`${origem}, linha ${linha}: ${erro.message}`);
    }

    throw erro;
}

const responsavel = normalizarNome(await lerLinha("Digite o nome do responsável: "));
const caminhoCadastro = await lerLinha("Digite o caminho do CSV de cadastro: ");
const caminhoVendas = await lerLinha("Digite o caminho do CSV de vendas: ");
let caminhoSaida = "";

while (true) {
    caminhoSaida = await lerLinha("Digite o caminho do CSV de saída (cópia da tabela): ");

    if (mesmoCaminho(caminhoSaida, caminhoCadastro) || mesmoCaminho(caminhoSaida, caminhoVendas)) {
        console.log("Erro: a saída não pode ser um dos arquivos de entrada. Tente novamente.");
        continue;
    }
    break;
}

let operacao = "leitura";

try {
    const cadastro = lerCsv(await lerTexto(caminhoCadastro), ["produto", "preco", "estoque", "minimo", "meta", "ativo"]);
    const nomes: string[] = [];
    const precos: number[] = [];
    const estoques: number[] = [];
    const minimos: number[] = [];
    const metas: number[] = [];
    const ativos: boolean[] = [];

    for (let i = 0; i < cadastro.length; i++) {
        try {
            nomes.push(normalizarNome(cadastro[i][0]));
            precos.push(validarNumero(cadastro[i][1], 0, Infinity, "preco"));
            estoques.push(validarInteiro(cadastro[i][2], 0, Infinity, "estoque"));
            minimos.push(validarInteiro(cadastro[i][3], 0, Infinity, "minimo"));

            const meta = validarNumero(cadastro[i][4], 0, Infinity, "meta");

            if (meta <= 0) {
                throw new ErroDados(`meta: ${meta} deve ser positiva.`);
            }

            metas.push(meta);
            ativos.push(validarBooleano(cadastro[i][5], "ativo"));
        } catch (erro) {
            comOrigem(erro, "Cadastro", i + 2);
        }
    }

    if (nomes.length === 0) {
        throw new ErroDados("O cadastro não possui produtos.");
    }

    exigirUnicos(nomes, "Cadastro");

    const registrosVendas = lerCsv(await lerTexto(caminhoVendas), ["produto", "p1", "p2", "p3"]);
    const nomesVendas: string[] = [];
    const quantidades: number[][] = [];

    for (let i = 0; i < registrosVendas.length; i++) {
        try {
            nomesVendas.push(normalizarNome(registrosVendas[i][0]));
            quantidades.push([
                validarInteiro(registrosVendas[i][1], 0, Infinity, "p1"),
                validarInteiro(registrosVendas[i][2], 0, Infinity, "p2"),
                validarInteiro(registrosVendas[i][3], 0, Infinity, "p3")
            ]);
        } catch (erro) {
            comOrigem(erro, "Vendas", i + 2);
        }
    }

    exigirUnicos(nomesVendas, "Vendas");

    for (let i = 0; i < nomesVendas.length; i++) {
        if (localizar(nomes, nomesVendas[i]) === -1) {
            throw new ErroDados(`Vendas, linha ${i + 2}: o produto "${nomesVendas[i]}" não consta no cadastro.`);
        }
    }

    const vendas: number[][] = [];

    for (let i = 0; i < nomes.length; i++) {
        const posicao = localizar(nomesVendas, nomes[i]);

        if (posicao === -1) {
            throw new ErroDados(`Vendas: o produto "${nomes[i]}" do cadastro não aparece no arquivo de vendas.`);
        }

        if (!ativos[i] && (quantidades[posicao][0] !== 0 || quantidades[posicao][1] !== 0 || quantidades[posicao][2] !== 0)) {
            throw new ErroDados(`Vendas, linha ${posicao + 2}: o produto inativo "${nomes[i]}" deve ter vendas zero.`);
        }

        vendas.push(quantidades[posicao]);
    }

    const estoquesFinais: number[] = [];

    for (let i = 0; i < nomes.length; i++) {
        let estoque = estoques[i];

        for (let j = 0; j < 3; j++) {
            try {
                estoque = atualizarEstoque(estoque, vendas[i][j]);
            } catch (erro) {
                if (erro instanceof RangeError) {
                    throw new ErroDados(`Estoque insuficiente no produto "${nomes[i]}", período p${j + 1}: ${erro.message} Processamento interrompido e relatório não gravado.`);
                }
                throw erro;
            }
        }

        estoquesFinais.push(estoque);
    }

    const receitas: number[][] = [];

    for (let i = 0; i < nomes.length; i++) {
        const linha: number[] = [];

        for (let j = 0; j < 3; j++) {
            linha.push(calcularSubtotal(precos[i], vendas[i][j]));
        }

        receitas.push(linha);
    }

    const unidades: number[] = [];
    const receitaProduto: number[] = [];
    const percentuais: number[] = [];
    const classificacoes: string[] = [];
    const barras: string[] = [];
    const alertas: boolean[] = [];

    for (let i = 0; i < nomes.length; i++) {
        unidades.push(somarLinha(vendas, i));
        receitaProduto.push(somarLinha(receitas, i));

        const repor = precisaReposicao(estoquesFinais[i], minimos[i]);
        const percentual = calcularPercentual(unidades[i], metas[i] * 3);
        let simbolos = Math.floor(percentual / 10);

        if (simbolos > 20) {
            simbolos = 20;
        }

        alertas.push(repor);
        percentuais.push(percentual);
        classificacoes.push(classificarProduto(ativos[i], repor, percentual));
        barras.push(gerarBarra(simbolos, "▓"));
    }

    const periodos = totaisPorPeriodo(vendas, receitas);
    const linhas = montarLinhasRelatorio(nomes, estoquesFinais, unidades, receitaProduto, percentuais, classificacoes, barras);

    const quadro = montarTabela(["Responsável"], [[responsavel]]);

    console.log("");
    for (let i = 0; i < quadro.length; i++) {
        console.log(quadro[i]);
    }

    console.log("\n===== PRODUTOS =====");
    const tabela = montarTabela(
        ["Produto", "Estoque final", "Unidades", "Receita (R$)", "% da meta", "Classificação", "Barra (▓ = 10 pontos)"],
        linhas
    );
    for (let i = 0; i < tabela.length; i++) {
        console.log(tabela[i]);
    }

    console.log("\n===== TOTAIS POR PERÍODO =====");
    for (let j = 0; j < periodos.length; j++) {
        console.log(`p${j + 1}: ${periodos[j][0]} unidade(s) | receita R$ ${periodos[j][1].toFixed(2)}`);
    }

    console.log("\n===== MAIOR RECEITA ENTRE OS PRODUTOS ATIVOS =====");
    const melhores = produtosComMaiorReceita(receitaProduto, ativos);

    if (melhores.length === 0) {
        console.log("Não há produtos ativos.");
    } else {
        const lista: string[] = [];

        for (let i = 0; i < melhores.length; i++) {
            lista.push(nomes[melhores[i]]);
        }

        console.log(`${lista.join(", ")} (R$ ${receitaProduto[melhores[0]].toFixed(2)})`);
    }

    operacao = "escrita";
    await gravarComConfirmacao(caminhoSaida, gerarCsv(cabecalhoRelatorio(), linhas));
} catch (erro) {
    tratarErro(erro, operacao);
}
