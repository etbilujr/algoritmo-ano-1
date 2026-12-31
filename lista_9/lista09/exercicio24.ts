import { lerLinha, lerNumero } from "./entrada.js";
import { dividirLinhas, lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { ErroDados, validarNumero, validarTexto } from "./validacao.js";

function validarData(texto: string): void {
    const partes = texto.trim().split("-");

    if (partes.length !== 3 || partes[0].length !== 4 || partes[1].length !== 2 || partes[2].length !== 2) {
        throw new ErroDados(`data: "${texto.trim()}" não está no formato AAAA-MM-DD.`);
    }

    const ano = Number(partes[0]);
    const mes = Number(partes[1]);
    const dia = Number(partes[2]);
    const data = new Date(Date.UTC(ano, mes - 1, dia));

    if (!Number.isInteger(ano) || !Number.isInteger(mes) || !Number.isInteger(dia)
        || data.getUTCFullYear() !== ano || data.getUTCMonth() !== mes - 1 || data.getUTCDate() !== dia) {
        throw new ErroDados(`data: "${texto.trim()}" não é uma data válida.`);
    }
}

function validarLinha(linha: string): number {
    const campos = linha.split(";");

    if (campos.length !== 3) {
        throw new ErroDados(`esperados 3 campos (data;descricao;valor), encontrados ${campos.length}.`);
    }

    validarData(campos[0]);
    validarTexto(campos[1], "descricao");
    return validarNumero(campos[2], 0, Infinity, "valor");
}

const entrada = await lerLinha("Digite o caminho do arquivo de despesas: ");
const limite = await lerNumero("Digite o limite de despesa: ", 0, Infinity);
let saida = "";

while (true) {
    saida = await lerLinha("Digite o caminho do arquivo de saída: ");

    if (mesmoCaminho(entrada, saida)) {
        console.log("Erro: a saída não pode ser o arquivo de entrada. Tente novamente.");
        continue;
    }
    break;
}

let operacao = "leitura";

try {
    const linhas = dividirLinhas(await lerTexto(entrada));
    const validas: string[] = [];
    const numeros: number[] = [];
    const valores: number[] = [];

    console.log("\n===== ERROS ENCONTRADOS =====");
    let erros = 0;

    for (let i = 0; i < linhas.length; i++) {
        try {
            valores.push(validarLinha(linhas[i]));
            validas.push(linhas[i]);
            numeros.push(i + 1);
        } catch (erro) {
            if (erro instanceof ErroDados) {
                erros++;
                console.log(`Linha ${i + 1}: ${erro.message}`);
            } else {
                throw erro;
            }
        }
    }

    if (erros === 0) {
        console.log("Nenhum erro.");
    }

    console.log("\n===== RESUMO =====");

    if (validas.length === 0) {
        console.log("Não há linhas válidas: a média não foi calculada e nada foi gravado.");
    } else {
        let total = 0;

        for (let i = 0; i < valores.length; i++) {
            total += valores[i];
        }

        console.log(`Linhas válidas: ${validas.length}`);
        console.log(`Total: R$ ${total.toFixed(2)}`);
        console.log(`Média: R$ ${(total / valores.length).toFixed(2)}`);
        console.log(`\nDespesas acima de R$ ${limite.toFixed(2)}:`);
        let acima = 0;

        for (let i = 0; i < valores.length; i++) {
            if (valores[i] > limite) {
                acima++;
                console.log(`Linha ${numeros[i]}: ${validas[i]}`);
            }
        }

        if (acima === 0) {
            console.log("Nenhuma despesa acima do limite.");
        }

        operacao = "escrita";
        await gravarComConfirmacao(saida, validas.join("\n") + "\n");
    }
} catch (erro) {
    tratarErro(erro, operacao);
}
