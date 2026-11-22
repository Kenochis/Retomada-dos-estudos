/*  Minha missão:

    1. Crie um Array contendo apenas os pedidos pendentes.
    2. Verifique se existe algum pedido cancelado.
    3. Verifique se todos os pedidos foram entregues.
    4. Mostre os resultados.
*/

const pedidos = [
    { numero: 101, status: "entregue" },
    { numero: 102, status: "pendente" },
    { numero: 103, status: "entregue" },
    { numero: 104, status: "cancelado" },
    { numero: 105, status: "pendente" }
];

const pedidosPendentes = pedidos.filter((pedido) => { // Filtrando os pedidos com status "pendente".
    return pedido.status === "pendente";
});

const pedidosCancelados = pedidos.some((pedido) => { // verificando de existe pedidos com status "cancelado".
    return pedido.status === "cancelado";
});

const pedidosEntregues = pedidos.every((pedido) => { // Verificando se todos os pedidos foram entregues.
    return pedido.status === "entregue";
});

const numeroDosPedidosPendentes = pedidosPendentes.map((pendente) => { // Pegando apenas os números dos pedidos pendentes.
    return pendente.numero;
});

console.log(`Pedidos pendentes: [${numeroDosPedidosPendentes.join((",", ", "))}]`); // usando .join() para abrir um espaço entre a vírgula e o próximo número.
console.log(`Existe pedidos cancelados?: ${pedidosCancelados}`);
console.log(`Todos os pedidos foram entregues?: ${pedidosEntregues}`);

// Concluido