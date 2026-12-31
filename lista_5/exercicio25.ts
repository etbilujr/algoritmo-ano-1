import { input } from "@inquirer/prompts";

let categorias = 0;
let produtos = 0;
let estoqueMinimo = 0;

while (true) {
    categorias = Number(await input({ message: "Digite a quantidade de categorias: " }));

    if (categorias < 1 || categorias % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    produtos = Number(await input({ message: "Digite a quantidade de produtos por categoria: " }));

    if (produtos < 1 || produtos % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    estoqueMinimo = Number(await input({ message: "Digite o estoque mínimo: " }));

    if (estoqueMinimo < 0) {
        console.log("Erro: o estoque mínimo não pode ser negativo. Tente novamente.");
        continue;
    }
    break;
}

for (let c = 1; c <= categorias; c++) {
    let valorCategoria = 0;
    let abaixoMinimo = 0;
    let invalidos = 0;

    console.log(`\n--- Categoria ${c} ---`);

    for (let p = 1; p <= produtos; p++) {
        let quantidade = 0;
        let preco = 0;
        let ativo = "";

        while (true) {
            quantidade = Number(await input({ message: `Produto ${p} - quantidade em estoque: ` }));

            if (isNaN(quantidade)) {
                console.log("Erro: digite um número válido. Tente novamente.");
                continue;
            }
            break;
        }

        while (true) {
            preco = Number(await input({ message: `Produto ${p} - preço unitário: ` }));

            if (preco < 0) {
                console.log("Erro: o preço deve ser um número não negativo. Tente novamente.");
                continue;
            }
            break;
        }

        while (true) {
            ativo = (await input({ message: `Produto ${p} está ativo? (true/false): ` })).toUpperCase();

            if (ativo !== "TRUE" && ativo !== "FALSE") {
                console.log("Erro: digite true ou false. Tente novamente.");
                continue;
            }
            break;
        }

        if (ativo === "FALSE") {
            console.log("Produto inativo: ignorado nos totais.");
            continue;
        }

        if (quantidade < 0) {
            invalidos++;
            console.log("Aviso: estoque negativo, produto sinalizado como inválido e ignorado.");
            continue;
        }

        valorCategoria += quantidade * preco;

        if (quantidade < estoqueMinimo) {
            abaixoMinimo++;
        }
    }

    console.log(`Categoria ${c}: valor do estoque ativo R$ ${valorCategoria.toFixed(2)}`);
    console.log(`Categoria ${c}: produtos abaixo do estoque mínimo: ${abaixoMinimo}`);
    console.log(`Categoria ${c}: produtos inválidos (estoque negativo): ${invalidos}`);
}