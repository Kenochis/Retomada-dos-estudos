// Utilize reduce() para encontrar o maior número do Array.

const numeros = [15, 82, 34, 96, 21, 57, 43];

const maiorNumero = numeros.reduce((acc, numero) => {
    if (acc > numero) {
        return acc;
    }

    return numero;
}, numeros[0]); 

console.log(maiorNumero);

// concluido