/*  Minha missão:

    1. Encontre o funcionário chamado "Pedro".
    2. Selecione todos os funcionários do departamento de TI.
    3. Crie um Array contendo apenas os nomes desses funcionários.
    4. Verifique se existe algum funcionário com salário superior a R$ 4.500.
*/

const funcionarios = [
    { nome: "Carlos", departamento: "TI", salario: 3500 },
    { nome: "Ana", departamento: "RH", salario: 2800 },
    { nome: "Pedro", departamento: "TI", salario: 4200 },
    { nome: "Mariana", departamento: "Financeiro", salario: 5000 },
    { nome: "João", departamento: "TI", salario: 3000 }
];

const funcionarioEspecifico = funcionarios.find((funcio) => { // Buscando um funcionário com o nome "Pedro".
    return funcio.nome === "Pedro";
});

const funcionariosTI = funcionarios.filter((funcio) => { // Filtrando apenas os funcionário do departamento de TI.
    return funcio.departamento === "TI";
});

const nomesDosFuncionariosTI = funcionariosTI.map((funcioTI) => { // Criando um novo array com os nomes dos funcionário de TI.
    return funcioTI.nome;
});

const funcionarioComValorAlto = funcionarios.some((funcio) => { // Verificando se algum funcionário ganha um salário superior a R$ 4.500 .
    return funcio.salario > 4500;
});

// Mostrando todos os resultados.
console.log(funcionarioEspecifico)
console.log(funcionariosTI)
console.log(nomesDosFuncionariosTI)
console.log(funcionarioComValorAlto)

// Concluido