import { lerLinha } from "./entrada.js";
import { lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { gerarCsv, lerCsv } from "./csv.js";
import { ErroDados, validarBooleano, validarInteiro, validarTexto } from "./validacao.js";
import { gerarBarra } from "./painel.js";
import { montarTabela } from "./tabela.js";

function buscar(lista: string[], valor: string): number {
    for (let i = 0; i < lista.length; i++) {
        if (lista[i].toLowerCase() === valor.toLowerCase()) {
            return i;
        }
    }

    return -1;
}

const entrada = await lerLinha("Digite o caminho do CSV (projeto;dia;concluidas;meta;ativo): ");
let saida = "";

while (true) {
    saida = await lerLinha("Digite o caminho do CSV de resultados: ");

    if (mesmoCaminho(entrada, saida)) {
        console.log("Erro: o resultado não pode ser o arquivo de entrada. Tente novamente.");
        continue;
    }
    break;
}

let operacao = "leitura";

try {
    const registros = lerCsv(await lerTexto(entrada), ["projeto", "dia", "concluidas", "meta", "ativo"]);
    const projetos: string[] = [];
    const metas: number[] = [];
    const ativos: boolean[] = [];
    const dias: string[] = [];
    const matriz: number[][] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            const projeto = validarTexto(registros[i][0], "projeto");
            const dia = validarTexto(registros[i][1], "dia");
            const concluidas = validarInteiro(registros[i][2], 0, Infinity, "concluidas");
            const meta = validarInteiro(registros[i][3], 1, Infinity, "meta");
            const ativo = validarBooleano(registros[i][4], "ativo");

            let p = buscar(projetos, projeto);

            if (p === -1) {
                projetos.push(projeto);
                metas.push(meta);
                ativos.push(ativo);

                const linha: number[] = [];

                for (let d = 0; d < dias.length; d++) {
                    linha.push(-1);
                }

                matriz.push(linha);
                p = projetos.length - 1;
            } else {
                if (metas[p] !== meta) {
                    throw new ErroDados(`meta ${meta} inconsistente para o projeto "${projeto}" (anterior: ${metas[p]}).`);
                }

                if (ativos[p] !== ativo) {
                    throw new ErroDados(`estado ativo inconsistente para o projeto "${projeto}".`);
                }
            }

            let d = buscar(dias, dia);

            if (d === -1) {
                dias.push(dia);

                for (let k = 0; k < matriz.length; k++) {
                    matriz[k].push(-1);
                }

                d = dias.length - 1;
            }

            if (matriz[p][d] !== -1) {
                throw new ErroDados(`o par projeto "${projeto}" e dia "${dia}" está repetido.`);
            }

            matriz[p][d] = concluidas;
        } catch (erro) {
            if (erro instanceof ErroDados) {
                throw new ErroDados(`Linha ${i + 2}: ${erro.message}`);
            }
            throw erro;
        }
    }

    if (projetos.length === 0) {
        console.log("O arquivo não possui registros.");
    } else {
        const totais: number[] = [];
        const registrados: number[] = [];
        const naMeta: number[] = [];
        const situacoes: string[] = [];
        const linhas: string[][] = [];
        const resultado: string[][] = [];

        for (let p = 0; p < projetos.length; p++) {
            let total = 0;
            let reg = 0;
            let dentro = 0;

            for (let d = 0; d < dias.length; d++) {
                if (matriz[p][d] >= 0) {
                    reg++;
                    total += matriz[p][d];

                    if (matriz[p][d] >= metas[p]) {
                        dentro++;
                    }
                }
            }

            let situacao = "";

            if (!ativos[p]) {
                situacao = "Inativo";
            } else if (dentro * 2 >= reg) {
                situacao = "Em dia";
            } else {
                situacao = "Atenção";
            }

            totais.push(total);
            registrados.push(reg);
            naMeta.push(dentro);
            situacoes.push(situacao);
            linhas.push([projetos[p], String(total), `${dentro}/${reg}`, situacao, gerarBarra(dentro, "▆")]);
            resultado.push([projetos[p], String(total), String(reg), String(dentro), situacao]);
        }

        const tabela = montarTabela(["Projeto", "Total", "Dias na meta", "Situação", "Barra (▆ = 1 dia na meta)"], linhas);

        for (let i = 0; i < tabela.length; i++) {
            console.log(tabela[i]);
        }

        let maiorTotal = -1;

        for (let p = 0; p < projetos.length; p++) {
            if (ativos[p] && totais[p] > maiorTotal) {
                maiorTotal = totais[p];
            }
        }

        console.log("\n===== RESUMO =====");

        if (maiorTotal < 0) {
            console.log("Não há projetos ativos.");
        } else {
            const melhores: string[] = [];

            for (let p = 0; p < projetos.length; p++) {
                if (ativos[p] && totais[p] === maiorTotal) {
                    melhores.push(projetos[p]);
                }
            }

            console.log(`Projeto(s) ativo(s) com maior total (${maiorTotal}): ${melhores.join(", ")}`);
        }

        operacao = "escrita";
        await gravarComConfirmacao(saida, gerarCsv(["projeto", "total", "dias_registrados", "dias_na_meta", "situacao"], resultado));
    }
} catch (erro) {
    tratarErro(erro, operacao);
}
