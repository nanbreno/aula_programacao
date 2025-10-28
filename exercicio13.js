function fibonacciSerie(numeros) {
    let inicial = 0; 
    let inicialtmp = 1;
    for (let i = 0; i < numeros; i++) {
        console.log(inicial); 
        let temp = inicial;
        inicial = inicialtmp;
        inicialtmp = temp + inicial; 
    }
}

    fibonacciSerie(7)