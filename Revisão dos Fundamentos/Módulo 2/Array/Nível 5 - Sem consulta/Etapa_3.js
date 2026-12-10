/*  Minha missão
    1. Crie um novo array contendo somente os alunos ativos. 
    2. Calcule a média de cada aluno e crie novos objetos contendo nome, media e ativo. 
    3. Crie um array contendo somente os alunos com média igual ou superior a 7. 
    4. Organize os alunos da maior para a menor média. 
    5. Encontre o aluno com a maior média. 
    6. Verifique se todos os alunos ativos possuem média igual ou superior a 6. 
    7. Verifique se existe algum aluno com média inferior a 5. 
    8. Crie um array contendo somente os nomes dos alunos aprovados. 

    9. Crie uma classificação dos alunos ativos, mostrando:
        1. Posição no ranking.
        2. Nome do aluno.
        3. Média final.
*/

const alunos = [
    { nome: "Carlos", notas: [8, 7, 9], ativo: true },
    { nome: "Ana", notas: [5, 6, 7], ativo: true },
    { nome: "Pedro", notas: [4, 3, 5], ativo: false },
    { nome: "Mariana", notas: [9, 10, 9], ativo: true },
    { nome: "João", notas: [6, 6, 5], ativo: true },
    { nome: "Lucas", notas: [10, 8, 9], ativo: false },
    { nome: "Beatriz", notas: [7, 8, 8], ativo: true }
];

// 1
const alunosAtivos = alunos.filter((aluno) => {
    return aluno.ativo === true;
});

// 2
const alunosComMedia = alunos.map((aluno) => {
    const media = () => {
        const notas = aluno.notas;

        let soma = 0;
        for (const nota of notas) {
            soma += nota;
        }

        return Number((soma / notas.length).toFixed(2)); // toFixed(2) -> arredonda para duas casas, mas retorna uma String.
    };                                                   // Number() -> converte essa String novamente em número, eliminando os zeros decimais desnecessários.

    return {
        nome: aluno.nome,
        media: media(),
        ativo: aluno.ativo
    };
});

// 3
const alunosComMediaPositiva = alunosComMedia.filter((alunoM) => {
    return alunoM.media >= 7;
});

// 4
const organizandoAlunosPorMedia = alunosComMedia.slice(0, alunosComMedia.length);

organizandoAlunosPorMedia.sort((a, b) => {
    return b.media - a.media;
});

// 5
const melhorAluno = organizandoAlunosPorMedia.at(0); // .at(0) -> Pega o primeiro item

// 6
const alunosAtivosComMedia = alunosComMedia.filter((alunoM) => {
    return alunoM.ativo === true;
});

const verificandoMediaDosAlunosAtivos = alunosAtivosComMedia.every((aluno) => {
    return aluno.media >= 6;
});

// 7
const verificandoAlunoComMediaBaixa = alunosComMedia.some((aluno) => {
    return aluno.media < 5;
});

// 8
const nomeDosAprovados = alunosComMediaPositiva.map((aluno) => {
    return aluno.nome;
});

// 9
const copiaDosAlunosAtivos = alunosAtivosComMedia.slice(0, alunosAtivosComMedia.length);

copiaDosAlunosAtivos.sort((a, b) => {
    return b.media - a.media;
});

const rankingsDosAlunosAtivos = copiaDosAlunosAtivos.map((alunosM, index) => {
    let classificacao = index + 1;
    
    return {
        Ranking: classificacao,
        Aluno: alunosM.nome,
        Media: alunosM.media
    }
});

console.log(rankingsDosAlunosAtivos);

// Concluido