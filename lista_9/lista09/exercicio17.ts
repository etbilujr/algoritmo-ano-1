import { lerBooleano, lerLinha, lerNumero } from "./entrada.js";
import { classificarProduto, gerarBarra } from "./painel.js";
import { tratarErro } from "./erros.js";

const nome = await lerLinha("Digite o nome do produto: ");
const ativo = await lerBooleano("O produto está ativo? (true/false): ");
const reposicao = await lerBooleano("O produto precisa de reposição? (true/false): ");
const percentual = await lerNumero("Digite o percentual da meta atingido: ", 0, Infinity);

try {
    const classificacao = classificarProduto(ativo, reposicao, percentual);
    let simbolos = Math.floor(percentual / 10);

    if (simbolos > 20) {
        simbolos = 20;
    }

    console.log("\n===== PAINEL =====");
    console.log(`Produto: ${nome}`);
    console.log(`Classificação: ${classificacao}`);
    console.log(`Barra (▓ = 10 pontos, máximo 20): ${gerarBarra(simbolos, "▓")} ${percentual.toFixed(1)}%`);
} catch (erro) {
    tratarErro(erro, "leitura");
}
