function soma(a,b){
    return a+b
}
function subtração(a,b){
    return a-b
}
function multiplicação(a,b){
    return a*b
}
function divisão(a,b){
    return a/b
}
var opção = prompt("Qual a operação você deseja usar? 1.soma\n  2.subtração\n 3.multiplicação\n 4.divisão")
var a = parseInt(prompt("Digite um número"))
var b = parseInt(prompt("Digite outro número"))
switch(opção){
    case`1`:
    alert(soma(a,b));break;
    case`2`:
    alert(subtração(a,b));break;
    case`3`:
    alert(multiplicação(a,b));break;
    case`4`:
    alert(divisão(a,b).toFixed(2));break;
    default:
        alert("Opção Inválida")

}