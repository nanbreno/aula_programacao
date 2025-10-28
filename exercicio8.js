// JEITO 1 DE ESCREVER
let valor1 = 10;
let valor2 = 25;
let valor3 = 20;

let maiorNumero = 0;

if (valor1 >= valor2 && valor1 >= valor3) {
  maiorNumero = valor1;
} else if (valor2 >= valor1 && valor2 >= valor3) {
  maiorNumero = valor2;
} else {
  maiorNumero = valor3;
}

console.log(maiorNumero);

// JEITO 2 DE ESCREVER
// let valor1 = 10;
// let valor2 = 25;
// let valor3 = 20;

// let maior = Math.max(valor1, valor2, valor3);

// console.log(maior)