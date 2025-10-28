function somaValores(num1, num2) {
    if (!isNaN(num1) && num1.toString().trim() !== "" && !isNaN(num2) && num2.toString().trim() !== "") {
        const soma = Number(num1) + Number(num2)
        console.log(`A soma dos valores ${num1} e ${num2} é ${soma}`)
    }
    else {
        console.log("Numero digitado não é válido")
    }
}
somaValores(1, 2)