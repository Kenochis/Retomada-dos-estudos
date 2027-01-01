// Calcule o valor total dos produtos.

const precos = [49.90, 120, 35.50, 80, 15];

const valorTotal = precos.reduce((acc, preco) => {
    return acc + preco;
}, 0);

console.log(valorTotal);

// concluido