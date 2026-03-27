let qtddias = parseInt(prompt("Quantos dias tem o mês?"))
let primeirodomingo = parseInt(prompt("Em que dia do mês ocorre o primeiro domingo?"))
var dias; qtddom=1
for(dias=1; dias<primeirodomingo; dias++){
document.writeln(dias)
}
document.writeln("<br>")
for(dias=primeirodomingo; dias<=qtddias; dias++){
    document.writeln(dias)
}
for(primeirodomingo=primeirodomingo+7; primeirodomingo<qtddias; primeirodomingo+=7){
    qtddom++
}
alert(qtddom)