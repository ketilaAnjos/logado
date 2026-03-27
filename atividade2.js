let ingressos = 50
let vendidos = parseInt(prompt("Quantos ingressos vendidos?"))
let restante = ingressos-vendidos
if (restante==0){
    alert("Não há mais ingressos")
}else{
    alert(" Ainda há " + restante + " ingressos disponível ")
}