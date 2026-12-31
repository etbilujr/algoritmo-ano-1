import { lerInteiro } from "./entrada.js";

function fatorial(n: number): number {
    if (n === 0 || n === 1) {
        return 1;
    }

    return n * fatorial(n - 1);
}

const n = await lerInteiro("Digite n (0 a 18): ", 0, 18);
const k = await lerInteiro(`Digite k (0 a ${n}): `, 0, n);

const fatN = fatorial(n);
const fatK = fatorial(k);
const fatNK = fatorial(n - k);
const combinacoes = Math.round(fatN / (fatK * fatNK));

console.log("\n===== RESUMO =====");
console.log(`${n}! = ${fatN}`);
console.log(`${k}! = ${fatK}`);
console.log(`${n - k}! = ${fatNK}`);
console.log(`Combinações C(${n}, ${k}): ${combinacoes}`);
