alert('da um alerta')
confirm("mensagem de confirmação")
console.log('mostra no console')
prompt("Para digitar algo")

// variavel
var nome = prompt("Digite o seu nome:")
alert('É um prazer te conhecer ' + nome)

// conversão de variavel texto para numerica
var n1 = Number.parseInt(prompt('Digite um número'))
var n2 = Number.parseInt(prompt('Digite outro número'))
alert('O primeiro numero é ' + n1 + ' e o segundo ' + n2)

//para somar
var soma =n1+n2
alert('A soma é' + soma)

//o document.write exibe na pagina
document.write('pão')

//estrutura condicional
if(soma>20){
    document. write('A soma é maior que vinte, e seu resultado é ' + soma)
}else{
    document. write('A soma é menor que vinte, e seu resultado é ' + soma)

}

//o <br> pula linha 
document. write('bom dia' + '<br>')
document. write('boa noite')
//OU
document. write('bom dia. <br>')
document. write('boa noite')
