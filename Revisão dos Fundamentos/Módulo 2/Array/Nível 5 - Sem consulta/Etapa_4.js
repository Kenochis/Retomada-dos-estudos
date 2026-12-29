/*  missão
    1. Crie um novo array contendo somente os funcionários ativos.
    2. Crie novos objetos contendo apenas nome, salario e departamento dos funcionários.
    3. Encontre todos os funcionários do departamento de TI.
    4. Organize os funcionários do maior para o menor salário, sem modificar o array original.
    5. Encontre o funcionário com o maior salário.
    6. Verifique se todos os funcionários ativos recebem mais de R$ 2.000.
    7. Verifique se existe algum funcionário inativo que recebe mais de R$ 5.000.
    8. Crie um novo array contendo somente os nomes dos funcionários que recebem menos de R$ 4.000.
    9. Aplique um aumento salarial de 10% em todos os funcionários ativos, criando novos objetos sem modificar o array original.

    Desafio:
    10. Crie uma classificação salarial dos funcionários ativos, mostrando:
    
        - Posição no ranking.
        - Nome do funcionário.
        - Departamento.
        - Salário atualizado.
*/

const funcionarios = [
    { nome: "Carlos", salario: 2800, departamento: "TI", ativo: true },
    { nome: "Ana", salario: 4500, departamento: "RH", ativo: true },
    { nome: "Pedro", salario: 1900, departamento: "TI", ativo: false },
    { nome: "Mariana", salario: 6200, departamento: "Financeiro", ativo: true },
    { nome: "João", salario: 3500, departamento: "TI", ativo: true },
    { nome: "Beatriz", salario: 5200, departamento: "RH", ativo: false },
    { nome: "Lucas", salario: 4100, departamento: "Financeiro", ativo: true },
    { nome: "Fernanda", salario: 3100, departamento: "TI", ativo: true }
];

// 1
const funcionariosAtivos = funcionarios.filter((funcio) => {
    return funcio.ativo; // apenas selecionar um item boleano já mostra os true.
});

// 2
const novaEstruturaDeFuncionarios = funcionarios.map((funcio) => {
    return {
        nome: funcio.nome,
        salario: funcio.salario,
        departamento: funcio.departamento
    };
});

// 3
const funcionariosTI = funcionarios.filter((funcio) => {
    return funcio.departamento === "TI";
});

// 4
const ordemDecrescenteDosSalariosDeFuncionarios = funcionarios.slice(0, funcionarios.length);

ordemDecrescenteDosSalariosDeFuncionarios.sort((a, b) => {
    return b.salario - a.salario;
});

// 5 - Método simples copiar, ordenar em ordem decrescente e pegar o maior salario.
const maiorSalario = [...funcionarios].sort((a, b) => b.salario - a.salario)[0];

// 6
const verificandoSalariosDosFuncionariosAtivos = funcionariosAtivos.every((funcio) => {
    return funcio.salario > 2000;
});

// 7
const verificandoFuncionariosInativos = funcionarios.some((funcio) => {
    return funcio.ativo === false && funcio.salario > 5000;
});

// 8
const funcionariosSelecionadosPorSalario = funcionarios.filter((funcio) => {
    return funcio.salario < 4000;
}).map((funcio) => funcio.nome);

// 9
const aumentoSalarialDosFuncionariosAtivos = [...funcionariosAtivos].map((funcio) => {
    const salario = funcio.salario;
    const valorDoAcrescimo = (salario / 100) * 10;
    const salarioFinal = salario + valorDoAcrescimo;

    return {
        nome: funcio.nome,
        salario: salarioFinal,
        departamento: funcio.departamento,
        ativo: funcio.ativo
    };
});

// 10
const rankingDosFuncionariosAtivos = [...aumentoSalarialDosFuncionariosAtivos].sort((a, b) => b.salario - a.salario).map((funcio, posicao) => {
    let classificacao = posicao + 1;
    
    return {
        Ranking: classificacao,
        nome: funcio.nome,
        departamento: funcio.departamento,
        salario: funcio.salario
    };
});

// Concluido >>>>>