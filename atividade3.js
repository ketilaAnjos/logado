let valor = parseInt(prompt("Qual o valor deseja sacar?"))
let notas = 0
while(valor>0){
    valor = valor - 10
    notas++
}
alert(" Receberá " + notas + "  notas de R$ 10 " )