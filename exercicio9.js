let lista = [0.5, -1, -5, -0.9, 10, 60, 60, 60, 101, -999999999]

let ctPositivo = 0;
let ctNegativo = 0;

for(i = 1; i <= lista.length; i++){
    if(lista[i] < 0){
        ctNegativo += 1
    } else{
        ctPositivo += 1
    }
}


console.log("=============================")
console.log("Positivos: " + ctPositivo)
console.log("=============================")

console.log("=============================")
console.log("Negativos: " + ctNegativo)
console.log("=============================")