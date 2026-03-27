let alunos = parseInt(prompt("Qual a quantidade de alunos?"))
let total = 0
for(let i = 1; i<=alunos; i++){
    let nota=parseFloat(prompt("Digite a nota do aluno"))
    total+=nota
}
let media = total/alunos
if(media>=7){
    alert("A média da turma é " + media.toFixed(2) +  " Partiu férias,  Turma aprovada ")
}else{
    alert("A média da turma é " + media. toFixed(2) +  " Mais uns dias galera, turma em recuperação ")
}