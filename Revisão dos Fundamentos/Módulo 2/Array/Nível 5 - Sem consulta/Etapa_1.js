/*  Minha missão:

    1. Criar um novo array contendo somente os funcionários ativos. -> (filter)
    2. Organizar esses funcionários do maior para o menor salário. -> (sort)
    3. Criar um novo array contendo somente os nomes dos funcionários. -> (filter)
    4. Encontrar o funcionário com o maior salário. -> (for..of)
    5. Verificar se todos os funcionários ativos recebem mais de R$ 2.000. -> (every)
    6. Verificar se existe algum funcionário inativo. -> (some)
*/

const funcionarios = [
    { nome: "Carlos", salario: 2500, ativo: true },
    { nome: "Ana", salario: 3200, ativo: true },
    { nome: "Pedro", salario: 1800, ativo: false },
    { nome: "Mariana", salario: 4500, ativo: true },
    { nome: "João", salario: 2100, ativo: false },
    { nome: "Lucas", salario: 3800, ativo: true }
];

// 1
const funcionariosAtivos = funcionarios.filter((funcio) => {
    return funcio.ativo === true;
});

// 2
funcionariosAtivos.sort((a, b) => {
    return b.salario - a.salario;
});

// 3
const nomesDosFuncionarios = funcionariosAtivos.filter((funcio) => {
    return funcio.nome;
});

// 4
let maiorSalario = 0;
let funcionarioComMaiorSalario = [];

for (const funcionario of funcionariosAtivos) {
    const salario = funcionario.salario;

    if (salario > maiorSalario) {
        maiorSalario = salario;
        funcionarioComMaiorSalario = funcionario;
    }
}

// 5
const verificandoSalarioDeTodos = funcionariosAtivos.every((funcioAt) => {
    return funcioAt.salario > 2000;
});

// 6
const verificandoInatividade = funcionarios.some((funcioAt) => {
    return funcioAt.ativo === false;
});

// Concluido