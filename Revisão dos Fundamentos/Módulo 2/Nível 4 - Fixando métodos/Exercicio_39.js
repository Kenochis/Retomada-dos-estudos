/*  Minha missão:

    1. Selecione os usuários ativos.
    2. Entre os ativos, selecione somente os maiores de idade.
    3. Crie uma lista contendo os nomes desses usuários.
    4. Encontre o usuário com ID 4.
    5. Verifique se todos os usuários ativos são maiores de idade.
*/

const usuarios = [
    { id: 1, nome: "Carlos", idade: 22, ativo: true },
    { id: 2, nome: "Ana", idade: 17, ativo: false },
    { id: 3, nome: "Pedro", idade: 30, ativo: true },
    { id: 4, nome: "Mariana", idade: 25, ativo: true },
    { id: 5, nome: "João", idade: 16, ativo: false }
];

const usuariosAtivos = usuarios.filter((usu) => {
    return usu.ativo === true;
});

const ativosMaiorDeIdade = usuariosAtivos.filter((usuAt) => {
    return usuAt.idade >= 18;
});

const nomeDosUsuariosAtivos = ativosMaiorDeIdade.map((usuAt) => {
    return usuAt.nome;
});

const procurandoUsuarioPorId = ativosMaiorDeIdade.find((usuAt) => {
    return usuAt.id === 4;
});

const verificandoMaioridadeDosUsuarios = usuariosAtivos.every((usuAt) => {
    return usuAt.idade >= 18;
});

console.log("Lista de usuários que estão ativos: ", usuariosAtivos);
console.log("Usuários ativos que são maiores de idade: ", ativosMaiorDeIdade);
console.log("Nome de todos os usuários ativos: ", nomeDosUsuariosAtivos);
console.log("Usuário do ID 4: ", procurandoUsuarioPorId);
console.log("Todos os usuários ativos são maiores de idade? ", verificandoMaioridadeDosUsuarios);