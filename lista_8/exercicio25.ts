import { lerBooleano, lerInteiro } from "./entrada.js";

function contarLivres(ocupacao: boolean[][], sala: number): number {
    if (!Number.isInteger(sala) || sala < 0 || sala >= ocupacao.length) {
        throw new RangeError(`Sala ${sala} inexistente.`);
    }

    let livres = 0;

    for (let h = 0; h < ocupacao[sala].length; h++) {
        if (!ocupacao[sala][h]) {
            livres++;
        }
    }

    return livres;
}

function encontrarSalasLivres(ocupacao: boolean[][], horario: number): number[] {
    const salas: number[] = [];

    for (let s = 0; s < ocupacao.length; s++) {
        if (!Number.isInteger(horario) || horario < 0 || horario >= ocupacao[s].length) {
            throw new RangeError(`Horário ${horario} inexistente.`);
        }

        if (!ocupacao[s][horario]) {
            salas.push(s);
        }
    }

    return salas;
}

const salas = await lerInteiro("Digite a quantidade de salas: ", 1, Infinity);
const horarios = await lerInteiro("Digite a quantidade de horários por sala: ", 1, Infinity);

const ocupacao: boolean[][] = [];

for (let s = 0; s < salas; s++) {
    const linha: boolean[] = [];

    for (let h = 0; h < horarios; h++) {
        linha.push(await lerBooleano(`Sala ${s}, horário ${h} está ocupado? (true/false): `));
    }

    ocupacao.push(linha);
}

const horario = await lerInteiro(`Digite o horário desejado (0 a ${horarios - 1}): `, 0, horarios - 1);
const minimo = await lerInteiro(`Digite a quantidade mínima de horários livres (0 a ${horarios}): `, 0, horarios);

try {
    const livresNoHorario = encontrarSalasLivres(ocupacao, horario);
    const atendem: number[] = [];

    for (let i = 0; i < livresNoHorario.length; i++) {
        if (contarLivres(ocupacao, livresNoHorario[i]) >= minimo) {
            atendem.push(livresNoHorario[i]);
        }
    }

    console.log("\n===== RESULTADO =====");

    if (atendem.length > 0) {
        for (let i = 0; i < atendem.length; i++) {
            console.log(`Sala ${atendem[i]}: horário ${horario} livre e ${contarLivres(ocupacao, atendem[i])} horário(s) livre(s) no total.`);
        }
    } else {
        console.log("Nenhuma sala atende às duas condições.");
    }
} catch (erro) {
    if (erro instanceof RangeError) {
        console.log(`Erro: ${erro.message}`);
    } else {
        throw erro;
    }
}
