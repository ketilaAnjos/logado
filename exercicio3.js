let quantidade = parseInt(prompt("Quantos produtos foram comprados?"))
let total=0
for(let i = 1; i<=quantidade; i++){
let preco = parseFloat(prompt("Digite o preço do produto?"))
total+=preco;
}
alert(`Total: R$ ${total.toFixed(2)}`)