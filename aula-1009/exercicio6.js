let horas = Number(prompt("Digite sua carga horária mensal: "))
let valor = Number(prompt("Digite o valor recebido por hora: "))
let sal = valor*horas
let salario = document.getElementById("salario-total")
salario.innerText=`Seu salário estimado no mês é: ${sal}`