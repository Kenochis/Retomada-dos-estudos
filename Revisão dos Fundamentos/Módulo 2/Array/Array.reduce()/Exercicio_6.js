// Utilize reduce() para descobrir quantas notas são iguais ou superiores a 7.

const notas = [8, 5, 9, 4, 7, 10, 6, 3];

const verificacaoDeNotas = notas.reduce((acc, nota) => {
    if (nota >= 7) {
        return acc + 1;
    }

    return acc;
}, 0);

console.log(verificacaoDeNotas);

// concluido