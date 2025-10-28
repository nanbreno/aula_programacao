function somaValores(numero) {
    let res = 1
    let valorFinal = 0;

    for (let i = 1; i <= numero; i++) {
        valorFinal += i;
    }

    console.log(valorFinal);

}

somaValores(10);