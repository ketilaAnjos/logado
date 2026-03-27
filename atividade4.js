let pedidos
let registrados = []
do{
    pedidos = prompt("Informe seu pedido de cardápio")
    if(pedidos=="sair" || pedidos=="sair")
        break;
    registrados.push(pedidos)
}
while(pedidos!=="sair" && pedidos!=="sair")
    alert("Pedido registrado")
document.writeln(`${registrados}`)