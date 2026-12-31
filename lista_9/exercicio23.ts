import { lerLinha } from "./entrada.js";
import { lerTexto } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { gerarCsv, lerCsv } from "./csv.js";
import { ErroDados, validarBooleano, validarTexto } from "./validacao.js";

const caminho = await lerLinha("Digite o caminho do CSV (sala;horario;ocupada): ");
const cabecalho = ["sala", "horario", "ocupada"];
let operacao = "leitura";

try {
    const registros = lerCsv(await lerTexto(caminho), cabecalho);
    const salas: string[] = [];
    const horarios: string[] = [];
    const ocupadas: boolean[] = [];

    for (let i = 0; i < registros.length; i++) {
        let sala = "";
        let horario = "";
        let ocupada = false;

        try {
            sala = validarTexto(registros[i][0], "sala");
            horario = validarTexto(registros[i][1], "horario");
            ocupada = validarBooleano(registros[i][2], "ocupada");
        } catch (erro) {
            if (erro instanceof ErroDados) {
                throw new ErroDados(`Linha ${i + 2}: ${erro.message}`);
            }
            throw erro;
        }

        for (let j = 0; j < salas.length; j++) {
            if (salas[j].toLowerCase() === sala.toLowerCase() && horarios[j].toLowerCase() === horario.toLowerCase()) {
                throw new ErroDados(`Linha ${i + 2}: a combinação sala "${sala}" e horário "${horario}" já foi cadastrada (linha ${j + 2}).`);
            }
        }

        salas.push(sala);
        horarios.push(horario);
        ocupadas.push(ocupada);
    }

    if (salas.length === 0) {
        console.log("O arquivo não possui registros.");
    } else {
        const salaBusca = await lerLinha("Digite a sala desejada: ");
        const horarioBusca = await lerLinha("Digite o horário desejado: ");
        let indice = -1;

        for (let i = 0; i < salas.length; i++) {
            if (salas[i].toLowerCase() === salaBusca.toLowerCase() && horarios[i].toLowerCase() === horarioBusca.toLowerCase()) {
                indice = i;
            }
        }

        if (indice === -1) {
            console.log(`Não foi possível reservar: a combinação sala "${salaBusca}" e horário "${horarioBusca}" não está cadastrada.`);
        } else if (ocupadas[indice]) {
            console.log(`Não foi possível reservar: a sala ${salas[indice]} já está ocupada no horário ${horarios[indice]}.`);
        } else {
            ocupadas[indice] = true;
            console.log(`Sala ${salas[indice]} reservada no horário ${horarios[indice]}.`);

            const linhas: string[][] = [];

            for (let i = 0; i < salas.length; i++) {
                linhas.push([salas[i], horarios[i], String(ocupadas[i])]);
            }

            operacao = "escrita";
            await gravarComConfirmacao(caminho, gerarCsv(cabecalho, linhas));
        }
    }
} catch (erro) {
    tratarErro(erro, operacao);
}
