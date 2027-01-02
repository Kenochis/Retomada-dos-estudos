// Descubra com reduce() quantos funcionários estão ativos.

const funcionarios = [
    { nome: "Carlos", ativo: true },
    { nome: "Ana", ativo: false },
    { nome: "Pedro", ativo: true },
    { nome: "Mariana", ativo: true },
    { nome: "Lucas", ativo: false }
];

const funcionariosAtivos = funcionarios.reduce((acc, funcionario) => {
    if (funcionario.ativo) {
        return acc + 1;
    }

    return acc;
}, 0);

console.log(funcionariosAtivos);

// concluido