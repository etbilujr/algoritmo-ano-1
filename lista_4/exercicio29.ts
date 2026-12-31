import { input } from "@inquirer/prompts";

let nome = await input({message: "Digite o nome do passageiro: "});
let idade: number = Number(await input({message: "Digite a idade do passageiro: "}));
let valorPassagem: number = Number(await input({message: "Digite o valor da passagem R$: "}));
let tipo = await input({message: "Digite o tipo de cliente (C comum, E estudante ou I idoso): "});
let documento = await input({message: "Apresentou documento? (S/N): "});

if(nome.trim() === ""){
    console.log("Nome inválido. Motivo: o nome não pode ficar em branco.");
}
else if(idade <= 0){
    console.log("Idade inválida. Motivo: a idade deve ser maior que zero.");
}
else if(valorPassagem <= 0){
    console.log("Valor da passagem inválido. Motivo: o valor deve ser maior que zero.");
}
else{
    let descricaoTipo: string = "";
    let status: string = "COMPRA APROVADA";
    let motivo: string = "";
    let desconto: number = 0;
    let tipoValido: boolean = true;

    switch(tipo.toUpperCase()){
        case 'C':
            descricaoTipo = "Comum";
            desconto = 0;
            break;
        case 'E':
            descricaoTipo = "Estudante";
            if(documento.toUpperCase() === "S"){
                desconto = valorPassagem * 0.50;
            }
            else{
                status = "COMPRA RECUSADA";
                motivo = "estudante sem documento de comprovação.";
            }
            break;
        case 'I':
            descricaoTipo = "Idoso";
            if(idade >= 60){
                if(documento.toUpperCase() === "S"){
                    desconto = valorPassagem;
                }
                else{
                    status = "COMPRA RECUSADA";
                    motivo = "idoso sem documento de comprovação.";
                }
            }
            else{
                status = "COMPRA RECUSADA";
                motivo = "passe gratuito apenas para maiores de 60 anos.";
            }
            break;
        default:
            tipoValido = false;
    }

    if(!tipoValido){
        console.log("Tipo de cliente inválido. Por favor, digite C, E ou I.");
    }
    else{
        let valorFinal: number = valorPassagem - desconto;

        if(status === "COMPRA RECUSADA"){
            valorFinal = 0;
            console.log("Compra não realizada. Motivo: " + motivo);
        }

        console.log("╔══════════════════════════════════════════╗");
        console.log("║           BILHETE DE PASSAGEM            ║");
        console.log("╠═════════════════╦════════════════════════╣");
        console.log(`║ Passageiro      ║ ${nome.trim().substring(0, 22).padEnd(22)} ║`);
        console.log(`║ Idade           ║ ${(idade + " anos").padEnd(22)} ║`);
        console.log(`║ Tipo            ║ ${descricaoTipo.padEnd(22)} ║`);
        console.log("╠═════════════════╬════════════════════════╣");
        console.log(`║ Valor original  ║ ${("R$ " + valorPassagem.toFixed(2)).padEnd(22)} ║`);
        console.log(`║ Desconto        ║ ${("R$ " + desconto.toFixed(2)).padEnd(22)} ║`);
        console.log(`║ Valor final     ║ ${("R$ " + valorFinal.toFixed(2)).padEnd(22)} ║`);
        console.log("╠═════════════════╬════════════════════════╣");
        console.log(`║ Status          ║ ${status.padEnd(22)} ║`);
        console.log("╚═════════════════╩════════════════════════╝");
    }
};