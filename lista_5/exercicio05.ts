import { input } from "@inquirer/prompts";

let focoAcumulado = 0;
let pausaAcumulada = 0;
let balanco = 0;

const menu = `
╔══════════════════════════════════╗
║ 1. Registrar minutos de foco     ║
║ 2. Registrar minutos de pausa    ║
║ 3. Resumo                        ║
║ 4. Retirar-se                    ║
╚══════════════════════════════════╝
`;
tudo: while (true) {
    console.log(menu);
  const opcao = await input({ message: "Digite a opção: " });
    switch (opcao) {
        case "1":
            const minutosFoco = Number(await input({ message: "Digite os minutos de foco: " }));
            if (minutosFoco < 0) {
                console.log("Duração inválida. Por favor, digite um valor positivo.");
            } else {
                focoAcumulado += minutosFoco;
            }
            break;
        case "2":
            const minutosPausa = Number(await input({ message: "Digite os minutos de pausa: " }));
            if (minutosPausa < 0) {
                console.log("Duração inválida. Por favor, digite um valor positivo.");
            } else {
                pausaAcumulada += minutosPausa;
            }
            break;
        case "3":
            if (pausaAcumulada === 0) {
            console.log(`Tempo total focado: ${focoAcumulado} minutos`);
            console.log(`Tempo total em pausas: ${pausaAcumulada} minutos`);
            console.log("Razão entre foco e pausa: Não aplicável (nenhuma pausa registrada)");
            break;
            }
            else if (pausaAcumulada > 0) {
                balanco = focoAcumulado / pausaAcumulada;
            
            console.log(`Tempo total focado: ${focoAcumulado} minutos`);
            console.log(`Tempo total em pausas: ${pausaAcumulada} minutos`);
            console.log(`Razão entre foco e pausa: ${balanco.toFixed(2)}`);
            break;
            }
        case "4":
            console.log("Saindo do programa...");
            break tudo;
        default:
            console.log("Opção inválida. Por favor, escolha uma opção válida.");
    }
}