// Calcule o valor total dos produtos que pertencem à categoria "Áudio".

const produtos = [
    { nome: "Teclado", preco: 150, categoria: "Periféricos" },
    { nome: "Mouse", preco: 80, categoria: "Periféricos" },
    { nome: "Monitor", preco: 950, categoria: "Monitores" },
    { nome: "Headset", preco: 250, categoria: "Áudio" },
    { nome: "Microfone", preco: 450, categoria: "Áudio" }
];

const valorTotalDosAudios = produtos.reduce((acc, produto) => {
    if (produto.categoria === "Áudio") {
        return acc + produto.preco;
    }

    return acc;
}, 0);

console.log(valorTotalDosAudios);

// concluido