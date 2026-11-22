/*  Minha missão:

    1. Crie um novo Array aplicando 15% de desconto em todos os produtos.
    2. Preserve o nome de cada produto.
    3. Mostre o nome e o novo preço.
    4. Confira se os preços originais continuam iguais.
*/

const produtos = [
    { nome: "Cadeira", preco: 500 },
    { nome: "Mesa", preco: 800 },
    { nome: "Monitor", preco: 1200 },
    { nome: "Mouse", preco: 100 }
];

const produtosComDesconto = produtos.map((produto) => { // Criando um novo Array com desconto no produto.
    const nome = produto.nome; // Preservando os nomes dos produtos.
    const preco = produto.preco;

    const desconto = (preco / 100) * 15; // Calculando valor do desconto.
    const precoComDesconto = preco - desconto; // Aplicando o desconto no preço original.

    return { // retornando a estrutura do object com o novo preço.
        nome: nome,
        preco: precoComDesconto
    };
});

console.log(`Produtos com desconto de 15% aplicado: `);
produtosComDesconto.forEach((produtoD) => { // Percorrendo produto linha por linha.
    console.log(`${produtoD.nome} - R$ ${produtoD.preco}`);
});

console.log(`------------------------------------------`)

console.log(`Produtos com preço original, sem desconto: `);
produtos.forEach((produtoS) => {
    console.log(`${produtoS.nome} - R$ ${produtoS.preco}`);
});

// Concluido