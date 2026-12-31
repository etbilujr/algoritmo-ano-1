import { input } from "@inquirer/prompts";

function descreverFaixa(minimo: number, maximo: number): string {
    if (minimo === -Infinity && maximo === Infinity) {
        return "finito";
    }

    if (maximo === Infinity) {
        return `maior ou igual a ${minimo}`;
    }

    if (minimo === -Infinity) {
        return `menor ou igual a ${maximo}`;
    }

    return `entre ${minimo} e ${maximo}`;
}

export async function lerNumero(mensagem: string, minimo: number, maximo: number): Promise<number> {
    const faixa = descreverFaixa(minimo, maximo);

    while (true) {
        const texto = (await input({ message: mensagem })).trim();
        const valor = Number(texto);

        if (texto === "" || !Number.isFinite(valor) || valor < minimo || valor > maximo) {
            console.log(`Erro: digite um número ${faixa}. Tente novamente.`);
            continue;
        }
        return valor;
    }
}

export async function lerInteiro(mensagem: string, minimo: number, maximo: number): Promise<number> {
    const faixa = descreverFaixa(minimo, maximo);

    while (true) {
        const texto = (await input({ message: mensagem })).trim();
        const valor = Number(texto);

        if (texto === "" || !Number.isInteger(valor) || valor < minimo || valor > maximo) {
            console.log(`Erro: digite um inteiro ${faixa}. Tente novamente.`);
            continue;
        }
        return valor;
    }
}

export async function lerBooleano(mensagem: string): Promise<boolean> {
    while (true) {
        const texto = (await input({ message: mensagem })).trim();

        if (texto === "true") {
            return true;
        }

        if (texto === "false") {
            return false;
        }

        console.log("Erro: digite apenas true ou false. Tente novamente.");
    }
}

export async function lerLinha(mensagem: string): Promise<string> {
    while (true) {
        const texto = (await input({ message: mensagem })).trim();

        if (texto === "") {
            console.log("Erro: o texto não pode ficar em branco. Tente novamente.");
            continue;
        }
        return texto;
    }
}

export async function confirmar(mensagem: string): Promise<boolean> {
    while (true) {
        const texto = (await input({ message: mensagem })).trim().toUpperCase();

        if (texto === "S") {
            return true;
        }

        if (texto === "N") {
            return false;
        }

        console.log("Erro: digite S para sim ou N para não. Tente novamente.");
    }
}
