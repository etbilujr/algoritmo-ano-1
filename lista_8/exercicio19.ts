import { lerBooleano, lerNumero } from "./entrada.js";

function dividir(dividendo: number, divisor: number): number {
    if (!Number.isFinite(dividendo) || !Number.isFinite(divisor)) {
        throw new RangeError("Os valores devem ser números finitos.");
    }

    if (divisor === 0) {
        throw new RangeError("Divisão por zero não é permitida.");
    }

    return dividendo / divisor;
}

while (true) {
    const continuar = await lerBooleano("\nDeseja realizar uma operação? (true/false): ");

    if (!continuar) {
        console.log("Encerrando o programa.");
        break;
    }

    const dividendo = await lerNumero("Digite o dividendo: ", -Infinity, Infinity);
    const divisor = await lerNumero("Digite o divisor: ", -Infinity, Infinity);

    try {
        console.log(`Resultado: ${dividir(dividendo, divisor)}`);
    } catch (erro) {
        if (erro instanceof RangeError) {
            console.log(`Erro: ${erro.message} Tente novamente.`);
        } else {
            throw erro;
        }
    }
}
