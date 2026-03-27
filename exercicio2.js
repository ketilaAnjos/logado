let idade = parseInt(prompt("Qual a sua idade?"))
let autorizacao = prompt("possui autorização?(true/false)").toUpperCase()
if(idade>=18 && autorizacao == "TRUE"){
    alert("Acesso permitido")
}else{
    alert("Acesso negado")
}