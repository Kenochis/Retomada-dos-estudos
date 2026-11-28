/*  Minha missão:

    1. Selecione as vendas acima de R$ 1.000.
    2. Organize essas vendas da maior para a menor.
    3. Crie uma lista contendo somente os nomes dos vendedores.
    4. Encontre a venda de maior valor.
*/

const vendas = [
    { vendedor: "Ana", valor: 1200 },
    { vendedor: "Carlos", valor: 800 },
    { vendedor: "Pedro", valor: 2500 },
    { vendedor: "Mariana", valor: 1800 },
    { vendedor: "João", valor: 3000 }
];

const vendasAltas = vendas.filter((venda) => {
    return venda.valor > 1000;
});

vendasAltas.sort((a, b) => { // Organizando vendas do Maior para o Menor.
    return b.valor - a.valor;
});

const nomesDosVendedores = vendasAltas.map((venda) => {
    return venda.vendedor;
});

const maiorVenda = () => {
    let maiorVendaAtual = 0;

    for (const venda of vendasAltas) {
        if(venda.valor > maiorVendaAtual) {
            maiorVendaAtual = venda;
        }
    }

    return maiorVendaAtual;
};

const mensagemComObjeto = (texto, objeto) => { // Método criado para exibir mensagens com objetos sem dar o erro: [object Object].
    console.log(texto);
    console.log(objeto);
};

mensagemComObjeto("Vendas maiores que R$1.000:", vendasAltas);
mensagemComObjeto("Nomes dos vendedores:", nomesDosVendedores);
mensagemComObjeto("Maior venda:", maiorVenda());

/* Outra forma de exibir mensagem que vá objeto:

    console.log("Vendas maiores que R$1.000: ", vendasAltas);
    console.log("Nomes dos vendedores", nomesDosVendedores);
    console.log("Melhor venda: ", maiorVenda());

    obs: Usar apenas a vírgula funciona, mas repete muito console.log()
*/

// Concluido