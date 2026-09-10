let conversor = document.getElementById('resultado-conversor')
const TAXA_DOLAR =  5
let quantidade = Number(prompt("Digite o valor em dólar:"))
let real = TAXA_DOLAR * quantidade
conversor.innerText = `O valor de ${quantidade} em reais é: ${real}`
