import { input } from "@inquirer/prompts";

let numero = 0;

while (true) {
    numero = Number(await input({ message: "Digite um inteiro entre 0 e 18: " }));

    if (numero < 0 || numero > 18 || numero % 1 !== 0) {
        console.log("Erro: digite um inteiro entre 0 e 18. Tente novamente.");
        continue;
    }
    break;
}

let fatorial = 1;

for (let i = 2; i <= numero; i++) {
    fatorial = fatorial * i;
}

let primo = true;

if (numero < 2) {
    primo = false;
}

for (let divisor = 2; divisor < numero; divisor++) {
    if (numero % divisor === 0) {
        primo = false;
        break;
    }
}

console.log("\n===== RESULTADOS =====");
console.log(`Fatorial de ${numero}: ${fatorial}`);

if (primo) {
    console.log(`${numero} é primo.`);
} else {
    console.log(`${numero} não é primo.`);
}