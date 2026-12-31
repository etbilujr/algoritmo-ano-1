import { input } from "@inquirer/prompts";

let consumo: number = Number(await input({message: "Digite o consumo de energia em kWh: "}));
let tipo = await input({message: "Digite o tipo de instalação (R, C ou I): "});
let tarifaSocial = await input({message: "Possui tarifa social? (S/N): "});

let tarifa: number = 3.00;
let valorBruto: number = consumo * tarifa;
let desconto: number = 0;
let total: number = 0;

if(consumo <= 0){
    console.log("Consumo inválido. Motivo: o consumo deve ser maior que zero.");
}
else{
    switch(tipo.toUpperCase()){
        case 'R':
            desconto = valorBruto * 0.50;
            total = valorBruto - desconto;

            if(tarifaSocial.toUpperCase() === "S"){
                if(consumo <= 70){
                    total = 35;
                    desconto = valorBruto - total;
                    console.log("Tarifa social aplicada: valor fixo de R$ 35,00.");
                }
                else{
                    console.log("Tarifa social não aplicada. Motivo: só é permitida para residências com consumo até 70 kWh.");
                }
            }

            console.log("+-----------------+----------------+");
            console.log("|          FATURA DE ENERGIA       |");
            console.log("+-----------------+----------------+");
            console.log(`| Consumo         | ${(consumo + " kWh").padEnd(14)} |`);
            console.log(`| Tarifa (kWh)    | ${("R$ " + tarifa.toFixed(2)).padEnd(14)} |`);
            console.log(`| Valor bruto     | ${("R$ " + valorBruto.toFixed(2)).padEnd(14)} |`);
            console.log(`| Desconto        | ${("R$ " + desconto.toFixed(2)).padEnd(14)} |`);
            console.log(`| Total           | ${("R$ " + total.toFixed(2)).padEnd(14)} |`);
            console.log("+-----------------+----------------+");
            break;
        case 'C':
            desconto = valorBruto * 0.25;
            total = valorBruto - desconto;

            if(tarifaSocial.toUpperCase() === "S"){
                console.log("Tarifa social não aplicada. Motivo: só é permitida para residências com consumo até 70 kWh.");
            }

            console.log("+-----------------+----------------+");
            console.log("|          FATURA DE ENERGIA       |");
            console.log("+-----------------+----------------+");
            console.log(`| Consumo         | ${(consumo + " kWh").padEnd(14)} |`);
            console.log(`| Tarifa (kWh)    | ${("R$ " + tarifa.toFixed(2)).padEnd(14)} |`);
            console.log(`| Valor bruto     | ${("R$ " + valorBruto.toFixed(2)).padEnd(14)} |`);
            console.log(`| Desconto        | ${("R$ " + desconto.toFixed(2)).padEnd(14)} |`);
            console.log(`| Total           | ${("R$ " + total.toFixed(2)).padEnd(14)} |`);
            console.log("+-----------------+----------------+");
            break;
        case 'I':
            desconto = 0;
            total = valorBruto - desconto;

            if(tarifaSocial.toUpperCase() === "S"){
                console.log("Tarifa social não aplicada. Motivo: só é permitida para residências com consumo até 70 kWh.");
            }

            console.log("+-----------------+----------------+");
            console.log("|          FATURA DE ENERGIA       |");
            console.log("+-----------------+----------------+");
            console.log(`| Consumo         | ${(consumo + " kWh").padEnd(14)} |`);
            console.log(`| Tarifa (kWh)    | ${("R$ " + tarifa.toFixed(2)).padEnd(14)} |`);
            console.log(`| Valor bruto     | ${("R$ " + valorBruto.toFixed(2)).padEnd(14)} |`);
            console.log(`| Desconto        | ${("R$ " + desconto.toFixed(2)).padEnd(14)} |`);
            console.log(`| Total           | ${("R$ " + total.toFixed(2)).padEnd(14)} |`);
            console.log("+-----------------+----------------+");
            break;
        default:
            console.log("Tipo de instalação inválido. Por favor, digite R, C ou I.");
    }
};