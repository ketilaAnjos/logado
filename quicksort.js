function quicksort(lista){
    if(lista.length<=1){
        return lista;
    }
    let pivo= lista[0];
    let menores =[]
    let maiores =[]
    for (let i=1; i<lista.length; i++){
        if(lista[i]<pivo){
            menores.push(lista[i]);
        }else{
            maiores.push(lista[i]);
        }
    }
    return quicksort(menores).concat(pivo,quicksort(maiores));
}
let numeros= [];
let quantidade = parseInt(prompt("Quantos números você quer digitar"))
 for(let i=0; i<quantidade;i++){
 numeros[i] = parseInt(prompt("Digite os números"))
 }
 alert(" Vetor desorganizado " + numeros)
let resultado = quicksort(numeros);
alert(" Vetor organizado " + resultado)