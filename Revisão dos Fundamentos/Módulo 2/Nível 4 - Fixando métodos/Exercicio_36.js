/*  Minha missão:

    1. Identifique os produtos que precisam de reposição (quantidade menor que o mínimo).
    2. Crie um Array contendo somente os nomes desses produtos.
    3. Verifique se todos os produtos estão com estoque adequado.
    4. Verifique se existe algum produto com quantidade igual a zero.
*/

const estoque = [
    { nome: "Teclado", quantidade: 15, minimo: 5 },
    { nome: "Mouse", quantidade: 3, minimo: 5 },
    { nome: "Monitor", quantidade: 8, minimo: 5 },
    { nome: "Headset", quantidade: 2, minimo: 5 },
    { nome: "Webcam", quantidade: 12, minimo: 5 }
];

const menorQueMinimo = estoque.filter((produto) => {
    if(produto.quantidade < produto.minimo) {
        return produto;
    }
});

const nomesDosSelecionados = menorQueMinimo.map((produto) => {
    return produto.nome;
});

const verificarEstoque = estoque.every((estoque) => {
    return estoque.quantidade >= estoque.minimo;
});

const verificarEstoqueZerado = estoque.some((estoque) => {
    return estoque.quantidade === 0;
});

console.log(menorQueMinimo);
console.log(`Produtos que precisam de reposição: ${nomesDosSelecionados.join((",", ", "))}`);
console.log(`Todos possuem estoque adequado?: ${verificarEstoque}`);
console.log(`Existe produto sem estoque?: ${verificarEstoqueZerado}`);

// Concluido