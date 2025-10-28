function multiplicarItem(num) {
    const Tabuada = []
    for (let ValorInicial = 1; ValorInicial < 11; ValorInicial++) {
        const calculo = num * ValorInicial;
        const Title = `${num} * ${ValorInicial}`

        objCalculo = {
            [Title]: calculo
        }
        console.log(calculo)

        Tabuada.push(objCalculo);

    }

    console.log(Tabuada)
}

multiplicarItem(9)