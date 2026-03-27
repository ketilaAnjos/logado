const tabuada = [1,2,3,4,5,6,7,8,9,10]
const resultado=[]
var numero = parseInt(prompt("Digite um número"))
for(let i = 0; i<10; i++ ){
    resultado[i]= tabuada[i] * numero
}
for(let i=0; i<10; i++){
    document.writeln(`${numero} x ${tabuada[i]}  =  ${resultado[i]} <br>`)
}

