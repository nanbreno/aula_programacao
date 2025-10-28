function fatorial(fatoriaN) {
    let resposta = 1;
    for (let i = 1; i <= fatoriaN; i++) {
        resposta *= i;     
    }
    console.log(resposta);
    return resposta;
}

fatorial(6)