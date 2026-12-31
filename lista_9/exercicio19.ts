import { appendFile } from "node:fs/promises";
import { lerBooleano, lerLinha, lerNumero } from "./entrada.js";
import { ehErroDeArquivo, mensagemErroArquivo } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";

class SaldoInsuficienteError extends Error {
    constructor(saldo: number, valor: number) {
        super(`Saldo insuficiente: saldo de R$ ${saldo.toFixed(2)} e saque de R$ ${valor.toFixed(2)}.`);
        this.name = "SaldoInsuficienteError";
    }
}

function sacar(saldo: number, valor: number): number {
    if (!Number.isFinite(saldo) || saldo < 0 || !Number.isFinite(valor) || valor < 0) {
        throw new RangeError("Saldo e valor de saque devem ser números finitos não negativos.");
    }

    if (valor > saldo) {
        throw new SaldoInsuficienteError(saldo, valor);
    }

    return saldo - valor;
}

let saldo = await lerNumero("Digite o saldo inicial: ", 0, Infinity);
const caminho = await lerLinha("Digite o caminho do arquivo de registro: ");
let pronto = false;

try {
    pronto = await gravarComConfirmacao(caminho, "Registro de saques\n");
} catch (erro) {
    tratarErro(erro, "escrita");
}

if (pronto) {
    let tentativa = 0;

    while (await lerBooleano("\nDeseja solicitar um saque? (true/false): ")) {
        const valor = await lerNumero("Digite o valor do saque: ", 0, Infinity);
        let registro = "";
        tentativa++;

        try {
            saldo = sacar(saldo, valor);
            registro = `Tentativa ${tentativa}: saque de R$ ${valor.toFixed(2)} APROVADO. Novo saldo: R$ ${saldo.toFixed(2)}`;
        } catch (erro) {
            if (erro instanceof SaldoInsuficienteError) {
                registro = `Tentativa ${tentativa}: saque de R$ ${valor.toFixed(2)} RECUSADO (${erro.message}) Saldo mantido: R$ ${saldo.toFixed(2)}`;
            } else {
                throw erro;
            }
        }

        console.log(registro);

        try {
            await appendFile(caminho, registro + "\n", "utf-8");
        } catch (erro) {
            if (ehErroDeArquivo(erro)) {
                console.log(`Falha ao registrar a tentativa ${tentativa} no arquivo: ${mensagemErroArquivo(erro, "escrita")}`);
            } else {
                throw erro;
            }
        }
    }

    console.log(`\nEncerrado. Saldo final: R$ ${saldo.toFixed(2)}`);
}
