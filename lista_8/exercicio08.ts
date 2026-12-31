import { lerInteiro, lerNumero } from "./entrada.js";

function calcularSaldoFinal(saldo: number, taxa: number, aporte: number, meses: number): number {
    if (meses === 0) {
        return saldo;
    }

    const novoSaldo = saldo + saldo * (taxa / 100) + aporte;
    return calcularSaldoFinal(novoSaldo, taxa, aporte, meses - 1);
}

const saldoInicial = await lerNumero("Digite o saldo inicial: ", 0, Infinity);
const taxa = await lerNumero("Digite a taxa mensal (0 a 100): ", 0, 100);
const aporte = await lerNumero("Digite o aporte mensal: ", 0, Infinity);
const prazo = await lerInteiro("Digite o prazo em meses (0 a 60): ", 0, 60);

const saldoFinal = calcularSaldoFinal(saldoInicial, taxa, aporte, prazo);
const totalAportado = aporte * prazo;
const rendimento = saldoFinal - saldoInicial - totalAportado;

console.log("\n===== RESUMO =====");
console.log(`Saldo final: R$ ${saldoFinal.toFixed(2)}`);
console.log(`Total aportado: R$ ${totalAportado.toFixed(2)}`);
console.log(`Rendimento: R$ ${rendimento.toFixed(2)}`);
