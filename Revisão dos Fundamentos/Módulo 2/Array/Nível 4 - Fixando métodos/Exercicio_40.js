/*  Minha missão:

    Parte 1 — Filtragem
    Selecione somente os produtos da categoria "Eletrônicos".
    -------------------------------------------------------------------

    Parte 2 — Transformação
    Crie uma lista contendo somente os nomes dos produtos eletrônicos.
    -------------------------------------------------------------------

    Parte 3 — Ordenação
    Organize todos os produtos do mais caro para o mais barato.
    -------------------------------------------------------------------

    Parte 4 — Busca
    Encontre o produto com ID 5.
    -------------------------------------------------------------------

    Parte 5 — Verificação
    Verifique se todos os produtos custam mais de R$ 50.
    -------------------------------------------------------------------

    Parte 6 — Verificação adicional
    Verifique se existe algum produto que custa mais de R$ 3.000.
    -------------------------------------------------------------------
*/

const produtos = [
    { id: 1, nome: "Notebook", preco: 3500, categoria: "Eletrônicos" },
    { id: 2, nome: "Celular", preco: 2200, categoria: "Eletrônicos" },
    { id: 3, nome: "Cadeira", preco: 700, categoria: "Móveis" },
    { id: 4, nome: "Mesa", preco: 900, categoria: "Móveis" },
    { id: 5, nome: "Teclado", preco: 200, categoria: "Acessórios" },
    { id: 6, nome: "Mouse", preco: 100, categoria: "Acessórios" }
];

const produtosEletronicos = produtos.filter((produto) => {
    return produto.categoria === "Eletrônicos";
});

const nomeDosProdutosEletronicos = produtosEletronicos.map((produtoTech) => {
    return produtoTech.nome;
});

produtos.sort((a, b) => {
    return b.preco - a.preco;
});

const procurandoProdutoPorId = produtos.find((produto) => {
    return produto.id === 5;
});

const verificandoSeTodosAtendemUmaCondicao = produtos.every((produto) => {
    return produto.preco > 50;
});

const verificandoUmaCondicao = produtos.some((produto) => {
    return produto.preco > 3000;
});

console.log("Produtos de categoria 'Eletrônicos': ", produtosEletronicos);
console.log("Nome dos produtos Eletrônicos: ", nomeDosProdutosEletronicos);
console.log("Lista dos produtos ordenada por preço: ", produtos);
console.log("Produto do Id 5: ", procurandoProdutoPorId);
console.log("Todos os produtos tem o preço maior que R$50? ", verificandoSeTodosAtendemUmaCondicao);
console.log("Existe algum produto que o preço ultrapasse R$3.000? ", verificandoUmaCondicao);