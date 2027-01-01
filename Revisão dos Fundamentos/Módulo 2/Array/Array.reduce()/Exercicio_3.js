// Calcule o total gasto com os salários dos funcionários.

const funcionarios = [
    { nome: "Carlos", salario: 2500 },
    { nome: "Ana", salario: 3200 },
    { nome: "Pedro", salario: 1800 },
    { nome: "Mariana", salario: 4500 }
];

const gastoTotal = funcionarios.reduce((acc, funcionario) => {
    return acc + funcionario.salario;
}, 0);

console.log(gastoTotal);

// concluido