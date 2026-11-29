/*  Minha missão:

    1. Selecione os jogos com avaliação igual ou superior a 7.
    2. Organize-os da maior avaliação para a menor.
    3. Crie um Array contendo somente os nomes.
    4. Verifique se todos os jogos selecionados possuem avaliação maior ou igual a 7.
*/

const jogos = [
    { nome: "Jogo A", avaliacao: 8.5 },
    { nome: "Jogo B", avaliacao: 6.2 },
    { nome: "Jogo C", avaliacao: 9.5 },
    { nome: "Jogo D", avaliacao: 7.8 },
    { nome: "Jogo E", avaliacao: 5.5 }
];

const jogosBemAvaliados = jogos.filter((jogo) => {
    return jogo.avaliacao >= 7;
});

jogosBemAvaliados.sort((a, b) => {
    return b.avaliacao - a.avaliacao;
});

const nomesDosJogos = jogosBemAvaliados.map((jogo) => {
    return jogo.nome;
});

const verificandoAvaliacaoDosJogos = jogosBemAvaliados.every((jogo) => {
    return jogo.avaliacao >= 7;
});

console.log("Jogos que tem avaliações acima ou igual a 7: ", jogosBemAvaliados);
console.log("Nomes dos jogos selecionados: ", nomesDosJogos);
console.log("Os jogos selecionados estão todos com avaliação acima ou igual a 7? ", verificandoAvaliacaoDosJogos);