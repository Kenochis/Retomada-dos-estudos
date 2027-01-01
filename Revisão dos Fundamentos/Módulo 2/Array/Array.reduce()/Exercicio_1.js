// Calcule a soma de todos os números utilizando reduce().

const numeros = [5, 10, 15, 20, 25];

const soma = numeros.reduce((acc, numero) => {
    return acc + numero;
}, 0);

console.log(soma);

// concluido