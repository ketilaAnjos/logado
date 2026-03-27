let pan=[]
let cont=0
for(let ano=1924; ano<=1992; ano+=4){
    pan[cont] = ano
    cont++;
}
for(let ano=1994; ano<=2026; ano+=4){
    pan[cont]=ano
    cont++
}
for(let i=0; i<cont; i++){
    document.writeln(pan[i]+ "<br>")
}