function calculoPorcentagem(preco, desconto) {
    let descontoUsuario = preco - (preco*(desconto/100));
    console.log(descontoUsuario)
}
 calculoPorcentagem(300, 15)