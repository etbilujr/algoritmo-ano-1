import { lerInteiro, lerLinha } from "./entrada.js";
import { lerTexto } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { gerarCsv, lerCsv, validarCampoCsv } from "./csv.js";
import { ErroDados, prefixarLinha, validarInteiro, validarTexto } from "./validacao.js";

const quantidade = await lerInteiro("Digite a quantidade de produtos: ", 1, Infinity);
const produtos: string[][] = [];

for (let i = 0; i < quantidade; i++) {
    let nome = "";

    while (true) {
        nome = await lerLinha(`Digite o nome do produto ${i + 1}: `);

        try {
            validarCampoCsv(nome, "Nome");
        } catch (erro) {
            if (erro instanceof ErroDados) {
                console.log(`Erro: ${erro.message} Tente novamente.`);
                continue;
            }
            throw erro;
        }
        break;
    }

    const estoque = await lerInteiro(`Digite a quantidade de "${nome}": `, 0, Infinity);
    produtos.push([nome, String(estoque)]);
}

const caminho = await lerLinha("Digite o caminho do arquivo CSV: ");
const cabecalho = ["nome", "quantidade"];
let operacao = "escrita";

try {
    const gravou = await gravarComConfirmacao(caminho, gerarCsv(cabecalho, produtos));

    if (gravou) {
        operacao = "leitura";
        const registros = lerCsv(await lerTexto(caminho), cabecalho);
        let total = 0;

        console.log("\n===== PRODUTOS EM ESTOQUE =====");
        for (let i = 0; i < registros.length; i++) {
            try {
                const nome = validarTexto(registros[i][0], "nome");
                const unidades = validarInteiro(registros[i][1], 0, Infinity, "quantidade");
                total += unidades;
                console.log(`${nome}: ${unidades} unidade(s)`);
            } catch (erro) {
                prefixarLinha(erro, i + 2);
            }
        }

        console.log(`\nTotal de unidades em estoque: ${total}`);
    } else {
        console.log("Gravação cancelada: o arquivo não foi lido.");
    }
} catch (erro) {
    tratarErro(erro, operacao);
}
