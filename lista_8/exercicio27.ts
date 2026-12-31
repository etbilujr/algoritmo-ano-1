import { lerBooleano, lerInteiro, lerNumero, lerTexto } from "./entrada.js";
import { calcularMedia } from "./colecoes.js";
import { gerarBarra } from "./indicadores.js";

function classificarSituacao(media: number, frequencia: number, projeto: boolean): string {
    if (media >= 7 && frequencia >= 75 && projeto) {
        return "Aprovado";
    }

    if (media >= 4 && media < 7 && frequencia >= 75 && projeto) {
        return "Recuperação";
    }

    return "Não aprovado";
}

function listarPendencias(media: number, frequencia: number, projeto: boolean): string[] {
    const pendencias: string[] = [];

    if (media < 4) {
        pendencias.push("média abaixo de 4");
    }

    if (frequencia < 75) {
        pendencias.push("frequência abaixo de 75%");
    }

    if (!projeto) {
        pendencias.push("projeto não entregue");
    }

    return pendencias;
}

const estudantes = await lerInteiro("Digite a quantidade de estudantes: ", 1, Infinity);
const avaliacoes = await lerInteiro("Digite a quantidade de avaliações por estudante: ", 1, Infinity);

const nomes: string[] = [];
const notas: number[][] = [];
const frequencias: number[] = [];
const projetos: boolean[] = [];

for (let e = 0; e < estudantes; e++) {
    const nome = await lerTexto(`Digite o nome do estudante ${e + 1}: `);
    const linha: number[] = [];

    for (let a = 0; a < avaliacoes; a++) {
        linha.push(await lerNumero(`Nota ${a + 1} de ${nome} (0 a 10): `, 0, 10));
    }

    nomes.push(nome);
    notas.push(linha);
    frequencias.push(await lerNumero(`Frequência de ${nome} (0 a 100): `, 0, 100));
    projetos.push(await lerBooleano(`${nome} entregou o projeto? (true/false): `));
}

try {
    const medias: number[] = [];
    const situacoes: string[] = [];
    let maiorNome = 4;
    let aprovados = 0;
    let recuperacao = 0;
    let naoAprovados = 0;

    for (let e = 0; e < nomes.length; e++) {
        const media = calcularMedia(notas[e]);
        const situacao = classificarSituacao(media, frequencias[e], projetos[e]);

        medias.push(media);
        situacoes.push(situacao);

        if (situacao === "Aprovado") {
            aprovados++;
        } else if (situacao === "Recuperação") {
            recuperacao++;
        } else {
            naoAprovados++;
        }

        if (nomes[e].length > maiorNome) {
            maiorNome = nomes[e].length;
        }
    }

    console.log(`\n╔${gerarBarra(maiorNome + 2, "═")}╦═════════╦════════════╦══════════════╗`);
    console.log(`║ ${"Nome".padEnd(maiorNome)} ║ ${"Média".padEnd(7)} ║ ${"Frequência".padEnd(10)} ║ ${"Situação".padEnd(12)} ║`);
    console.log(`╠${gerarBarra(maiorNome + 2, "═")}╬═════════╬════════════╬══════════════╣`);

    for (let e = 0; e < nomes.length; e++) {
        console.log(`║ ${nomes[e].padEnd(maiorNome)} ║ ${medias[e].toFixed(2).padEnd(7)} ║ ${(frequencias[e].toFixed(1) + "%").padEnd(10)} ║ ${situacoes[e].padEnd(12)} ║`);
    }

    console.log(`╚${gerarBarra(maiorNome + 2, "═")}╩═════════╩════════════╩══════════════╝`);

    console.log("\n===== GRÁFICO (✩ = 1 estudante) =====");
    console.log(`${"Aprovado".padEnd(12)} | ${aprovados > 0 ? gerarBarra(aprovados, "✩") : ""} (${aprovados})`);
    console.log(`${"Recuperação".padEnd(12)} | ${recuperacao > 0 ? gerarBarra(recuperacao, "✩") : ""} (${recuperacao})`);
    console.log(`${"Não aprovado".padEnd(12)} | ${naoAprovados > 0 ? gerarBarra(naoAprovados, "✩") : ""} (${naoAprovados})`);

    console.log("\n===== PENDÊNCIAS DOS NÃO APROVADOS =====");

    if (naoAprovados === 0) {
        console.log("Nenhum estudante não aprovado.");
    }

    for (let e = 0; e < nomes.length; e++) {
        if (situacoes[e] === "Não aprovado") {
            console.log(`${nomes[e]}: ${listarPendencias(medias[e], frequencias[e], projetos[e]).join(", ")}`);
        }
    }
} catch (erro) {
    if (erro instanceof RangeError) {
        console.log(`Erro: ${erro.message}`);
    } else {
        throw erro;
    }
}
