let numeros = []
let quantidade=parseInt(prompt("Quantos números vai digitar"))
for(let i = 0; i<quantidade; i++){
    numeros[i]=parseInt(prompt("Digite os números"))
}
for(let i= 0; i<quantidade;i++){
    document.writeln(numeros[i] + ",")
}

