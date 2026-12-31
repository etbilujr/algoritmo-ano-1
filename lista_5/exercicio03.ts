import { input } from "@inquirer/prompts";

let inferior = 0;
let superior = 0;

while (true) {
    inferior = Number(await input({ message: "Digite o limite inferior: " }));

    if (isNaN(inferior)) {
        console.log("Erro: o limite inferior deve ser um número. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    superior = Number(await input({ message: "Digite o limite superior: " }));

    if (isNaN(superior)) {
        console.log("Erro: o limite superior deve ser um número. Tente novamente.");
        continue;
    }

    if (inferior >= superior) {
        console.log(`Erro: o limite superior deve ser maior que o inferior (${inferior}). Tente novamente.`);
        continue;
    }
    break;
}

let abaixo = 0;
let dentro = 0;
let acima = 0;
let fora = 0;

while (true) {
    const contagem = Number(
        await input({ message: "Digite a medição (-999 para encerrar): " })
    );

    if (contagem === -999) {
        break;
    }

    if (isNaN(contagem)) {
        console.log("Erro: digite um número válido. Tente novamente.");
        continue;
    }

    if (contagem < -999) {
        fora++;
        console.log("Aviso: valor menor que -999 ignorado.");
        continue;
    }

    if (contagem < inferior || contagem > -999 ) {
        abaixo++;
    } else if (contagem <= superior) {
        dentro++;
    } else {
        acima++;
    }
}

const validas = abaixo + dentro + acima;

if (validas > 0) {
    console.log("===== RESUMO =====");
    console.log(`Intervalo: [${inferior}, ${superior}]`);
    console.log(`Medições abaixo do limite inferior: ${abaixo}`);
    console.log(`Medições dentro do intervalo: ${dentro}`);
    console.log(`Medições acima do limite superior: ${acima}`);
    console.log(`Entradas ignoradas (negativas): ${fora}`);
} else {
    console.log("===== RESUMO =====");
    console.log("Nenhuma medição válida registrada.");
    console.log(`Entradas ignoradas (negativas): ${fora}`);
}