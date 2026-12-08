/*  Minha missão

    1. Crie um novo array contendo somente os produtos disponíveis em estoque. -> (filter)
    2. Organize esses produtos do mais caro para o mais barato. -> (sort)
    3. Crie um array contendo somente os nomes dos produtos que custam menos de R$ 500. -> (forEach)
    4. Encontre o produto mais caro. -> (for..of)
    5. Verifique se todos os produtos da categoria "Áudio" custam menos de R$ 500. -> (every)
    6. Verifique se existe algum produto sem estoque. -> (some)
    7. Crie um novo array com os produtos da categoria "Periféricos" e aplique um desconto de 10% no preço de cada um, sem alterar o array original. -> (map + filter)
*/

const produtos = [
    { nome: "Teclado", preco: 150, estoque: 10, categoria: "Periféricos" },
    { nome: "Mouse", preco: 80, estoque: 0, categoria: "Periféricos" },
    { nome: "Monitor", preco: 950, estoque: 5, categoria: "Monitores" },
    { nome: "Headset", preco: 250, estoque: 3, categoria: "Áudio" },
    { nome: "Webcam", preco: 300, estoque: 0, categoria: "Periféricos" },
    { nome: "Microfone", preco: 450, estoque: 8, categoria: "Áudio" },
    { nome: "Notebook", preco: 3500, estoque: 2, categoria: "Computadores" }
];

// 1
const produtosDisponiveis = produtos.filter((p) => {
    return p.estoque > 0;
});

// 2
produtosDisponiveis.sort((a, b) => {
    return b.preco - a.preco;
});

// 3
let nomeDosProdutosAbaixoDe500 = [];

for (const produto of produtos) {
    if (produto.preco < 500) {
        nomeDosProdutosAbaixoDe500.push(produto.nome);
    }
}

// 4
let valorMaisCaro = 0;
let produtoMaisCaro = null;

for (const produto of produtosDisponiveis) {
    if (produto.preco > valorMaisCaro) {
        valorMaisCaro = produto.preco;
        produtoMaisCaro = produto;
    }
}

// 5
const produtosDeCategoriaAudio = produtos.filter((p) => {
    return p.categoria === "Áudio";
});

const verificandoCategoriasAudio = produtosDeCategoriaAudio.every((p) => {
    return p.preco < 500;
});

// 6
const verificandoProdutoSemEstoque = produtos.some((p) => {
    return p.estoque === 0;
});

// 7
const produtosPerifericos = produtos.filter((p) => {
    return p.categoria === "Periféricos";
});

const perifericosComDesconto = produtosPerifericos.map((p) => {
    const precoOriginal = p.preco;
    const desconto = (precoOriginal / 100) * 10;
    const precoComDesconto = precoOriginal - desconto;

    return { 
        nome: p.nome, 
        preco: precoComDesconto, 
        estoque: p.estoque, 
        categoria: p.categoria 
    };
});

console.log(perifericosComDesconto)

// Concluido