let numeros=[];
 let tamanho = parseInt(prompt("Digite quantos numeros"))
function inserir(){
for(let i=0;i<tamanho;i++){
        numeros[i]=parseInt(prompt("Quais números"))
}
}
 function mostrar(){  
 for(let i=0; i<tamanho; i++){
    document.writeln(numeros[i])
 }
 }
 inserir();
 mostrar();