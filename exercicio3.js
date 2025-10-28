function validadorNumero(numero) {

    const verificacao = numero % 2 === 0
    if (verificacao) {
        console.log("Numero e par")
    }
    else {
        console.log("Numero é impar")

    }
}

validadorNumero (9)