let status = document.getElementById("status-media")
let n1 = Number(prompt("Digite a primeira nota:"))
let n2 = Number(prompt("Digite a segunda nota:"))
let media = (n1+n2)/2
status.innerText = `A média final do aluno é ${media}`