'use strict'
const soma = document.getElementById("botao-somar")
function mostrarResultadoSoma() {
   
    const valor1 = document.getElementById('caixa-valor1')
    const valor2 = document.getElementById('caixa-valor2')
    const resultado = document.getElementById('resultado')

    resultado.textContent = Number(valor1.value) + Number(valor2.value)

}
soma.addEventListener('click', mostrarResultadoSoma)

const subtrai = document.getElementById("botao-subtrair")
function mostrarResultadoSubtrai() {
   
    const valor1 = document.getElementById('caixa-valor1')
    const valor2 = document.getElementById('caixa-valor2')
    const resultado = document.getElementById('resultado')

    resultado.textContent = Number(valor1.value) - Number(valor2.value)


}
subtrai.addEventListener('click', mostrarResultadoSubtrai)


const multiplica = document.getElementById("botao-multiplicar")
function mostrarResultadoMultiplica() {
   
    const valor1 = document.getElementById('caixa-valor1')
    const valor2 = document.getElementById('caixa-valor2')
    const resultado = document.getElementById('resultado')

    resultado.textContent = Number(valor1.value) * Number(valor2.value)

}
multiplica.addEventListener('click', mostrarResultadoMultiplica)


const divide = document.getElementById("botao-dividir")
function mostrarResultadoDivide() {
   
    const valor1 = document.getElementById('caixa-valor1')
    const valor2 = document.getElementById('caixa-valor2')
    const resultado = document.getElementById('resultado')

    resultado.textContent = Number(valor1.value) / Number(valor2.value)

}
divide.addEventListener('click', mostrarResultadoDivide)

