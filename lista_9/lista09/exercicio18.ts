import { lerLinha, lerNumero } from "./entrada.js";
import { lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { gerarCsv, lerCsv } from "./csv.js";
import { prefixarLinha, validarBooleano, validarNumero, validarTexto } from "./validacao.js";

const entrada = await lerLinha("Digite o caminho do CSV (produto;preco;ativo): ");
const limite = await lerNumero("Digite o limite de preço: ", 0, Infinity);
let saida = "";

while (true) {
    saida = await lerLinha("Digite o caminho do CSV de saída: ");

    if (mesmoCaminho(entrada, saida)) {
        console.log("Erro: a saída não pode ser o arquivo de entrada. Tente novamente.");
        continue;
    }
    break;
}

const cabecalho = ["produto", "preco", "ativo"];
let operacao = "leitura";

try {
    const registros = lerCsv(await lerTexto(entrada), cabecalho);
    const validos: string[][] = [];
    const selecionados: string[][] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            const produto = validarTexto(registros[i][0], "produto");
            const preco = validarNumero(registros[i][1], 0, Infinity, "preco");
            const ativo = validarBooleano(registros[i][2], "ativo");

            validos.push([produto, String(preco), String(ativo)]);

            if (ativo && preco > limite) {
                selecionados.push([produto, String(preco), String(ativo)]);
            }
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    console.log("\n===== RESULTADO =====");
    console.log(`Registros válidos: ${validos.length}`);
    console.log(`Produtos ativos com preço acima de ${limite}: ${selecionados.length}`);

    if (selecionados.length === 0) {
        console.log("Nenhum produto atende ao filtro (o CSV de saída terá só o cabeçalho).");
    }

    operacao = "escrita";
    await gravarComConfirmacao(saida, gerarCsv(cabecalho, selecionados));
} catch (erro) {
    tratarErro(erro, operacao);
}
