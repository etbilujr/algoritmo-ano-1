import { input } from "@inquirer/prompts";

let nome = await input({message: "Digite o nome do funcionário: "});
let salarioBruto: number = Number(await input({message: "Digite o salário bruto: "}));
let percentualImposto: number = Number(await input({message: "Digite o percentual de imposto: "}));
let percentualContribuicao: number = Number(await input({message: "Digite o percentual de contribuição: "}));
let codigo = await input({message: "Digite o código de avaliação (A, B ou C): "});

if(nome.trim() === ""){
    console.log("Nome inválido. Motivo: o nome não pode ficar em branco.");
}
else if(salarioBruto <= 0){
    console.log("Salário inválido. Motivo: o salário bruto deve ser maior que zero.");
}
else if(percentualImposto < 0 || percentualImposto > 100){
    console.log("Percentual de imposto inválido. Motivo: o valor deve estar entre 0 e 100.");
}
else if(percentualContribuicao < 0 || percentualContribuicao > 100){
    console.log("Percentual de contribuição inválido. Motivo: o valor deve estar entre 0 e 100.");
}
else if(percentualImposto + percentualContribuicao > 100){
    console.log("Percentuais inválidos. Motivo: a soma de imposto e contribuição não pode passar de 100.");
}
else{
    let percentualBonus: number = 0;
    let barra: string = "";
    let avaliacaoValida: boolean = true;

    switch(codigo.toUpperCase()){
        case 'A':
            percentualBonus = 0.20;
            barra = "▁▃▅▆";
            break;
        case 'B':
            percentualBonus = 0.10;
            barra = "▁▃▅";
            break;
        case 'C':
            percentualBonus = 0;
            barra = "▁▃";
            break;
        default:
            avaliacaoValida = false;
    }

    if(!avaliacaoValida){
        console.log("Código de avaliação inválido. Por favor, digite A, B ou C.");
    }
    else{
        let bonus: number = salarioBruto * percentualBonus;
        let imposto: number = salarioBruto * (percentualImposto / 100);
        let contribuicao: number = salarioBruto * (percentualContribuicao / 100);
        let descontos: number = imposto + contribuicao;
        let salarioLiquido: number = salarioBruto + bonus - descontos;

        console.log("╔══════════════════════════════════════════╗");
        console.log("║               CONTRACHEQUE               ║");
        console.log("╠═════════════════╦════════════════════════╣");
        console.log(`║ Funcionário     ║ ${nome.trim().substring(0, 22).padEnd(22)} ║`);
        console.log("╠═════════════════╬════════════════════════╣");
        console.log(`║ Salário bruto   ║ ${("R$ " + salarioBruto.toFixed(2)).padEnd(22)} ║`);
        console.log(`║ Bônus           ║ ${("R$ " + bonus.toFixed(2)).padEnd(22)} ║`);
        console.log(`║ Descontos       ║ ${("R$ " + descontos.toFixed(2)).padEnd(22)} ║`);
        console.log(`║ Salário líquido ║ ${("R$ " + salarioLiquido.toFixed(2)).padEnd(22)} ║`);
        console.log("╠═════════════════╬════════════════════════╣");
        console.log(`║ Avaliação       ║ ${(codigo.toUpperCase() + "  " + barra).padEnd(22)} ║`);
        console.log("╚═════════════════╩════════════════════════╝");
    }
};