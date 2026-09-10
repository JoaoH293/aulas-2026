let preco_origin = Number(prompt("Digite o preço original do eletrônico: "))
let desconto = (90/100)*preco_origin
let preco_final = document.getElementById("preco-final")
preco_final.innerText = `O valor do produto com desconto é R$${desconto}`