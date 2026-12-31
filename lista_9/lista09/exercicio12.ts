import { lerLinha } from "./entrada.js";
import { lerTexto } from "./arquivos.js";
import { tratarErro } from "./erros.js";
import { lerCsv } from "./csv.js";
import { prefixarLinha, validarBooleano, validarNumero, validarTexto } from "./validacao.js";

const caminho = await lerLinha("Digite o caminho do CSV (nome;preco;ativo): ");

try {
    const registros = lerCsv(await lerTexto(caminho), ["nome", "preco", "ativo"]);
    const nomes: string[] = [];
    const precos: number[] = [];
    const ativos: boolean[] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            nomes.push(validarTexto(registros[i][0], "nome"));
            precos.push(validarNumero(registros[i][1], 0, Infinity, "preco"));
            ativos.push(validarBooleano(registros[i][2], "ativo"));
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    console.log("\n===== PRODUTOS ATIVOS =====");
    let encontrados = 0;

    for (let i = 0; i < nomes.length; i++) {
        if (ativos[i]) {
            encontrados++;
            console.log(`${nomes[i]}: R$ ${precos[i].toFixed(2)}`);
        }
    }

    if (encontrados === 0) {
        console.log("Nenhum produto ativo.");
    }
} catch (erro) {
    tratarErro(erro, "leitura");
}
