import { lerLinha, lerNumero } from "./entrada.js";
import { lerTexto } from "./arquivos.js";
import { tratarErro } from "./erros.js";
import { lerCsv } from "./csv.js";
import { prefixarLinha, validarNumero, validarTexto } from "./validacao.js";

const caminho = await lerLinha("Digite o caminho do arquivo CSV (nome;nota;frequencia): ");

try {
    const registros = lerCsv(await lerTexto(caminho), ["nome", "nota", "frequencia"]);
    const nomes: string[] = [];
    const notas: number[] = [];
    const frequencias: number[] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            nomes.push(validarTexto(registros[i][0], "nome"));
            notas.push(validarNumero(registros[i][1], 0, 10, "nota"));
            frequencias.push(validarNumero(registros[i][2], 0, 100, "frequencia"));
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    if (nomes.length === 0) {
        console.log("O arquivo não possui estudantes.");
    } else {
        const limite = await lerNumero("Digite o limite de nota (0 a 10): ", 0, 10);

        console.log("\n===== APROVADOS =====");
        let aprovados = 0;

        for (let i = 0; i < nomes.length; i++) {
            if (notas[i] >= 7 && frequencias[i] >= 75) {
                aprovados++;
                console.log(`${nomes[i]} (nota ${notas[i]}, frequência ${frequencias[i]}%)`);
            }
        }

        if (aprovados === 0) {
            console.log("Nenhum estudante aprovado.");
        }

        console.log("\n===== PENDÊNCIAS DOS DEMAIS =====");
        let pendentes = 0;

        for (let i = 0; i < nomes.length; i++) {
            if (!(notas[i] >= 7 && frequencias[i] >= 75)) {
                pendentes++;
                let pendencia = "";

                if (notas[i] < 7) {
                    pendencia = `nota abaixo de 7 (${notas[i]})`;
                }

                if (frequencias[i] < 75) {
                    if (pendencia !== "") {
                        pendencia += " e ";
                    }
                    pendencia += `frequência abaixo de 75% (${frequencias[i]}%)`;
                }

                console.log(`${nomes[i]}: ${pendencia}`);
            }
        }

        if (pendentes === 0) {
            console.log("Nenhuma pendência.");
        }

        console.log(`\n===== NOTA INFERIOR A ${limite} =====`);
        let abaixo = 0;

        for (let i = 0; i < nomes.length; i++) {
            if (notas[i] < limite) {
                abaixo++;
                console.log(`${nomes[i]}: ${notas[i]}`);
            }
        }

        if (abaixo === 0) {
            console.log("Nenhum estudante com nota inferior ao limite.");
        }
    }
} catch (erro) {
    tratarErro(erro, "leitura");
}
