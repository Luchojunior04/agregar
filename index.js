const num = document.getElementById("numeroInput")
const mayor = document.getElementById("mayor")
const boton = document.getElementById("submitBtn")
const p = document.getElementById("el mayor")

let lista = [];

function actualizarListado(){
    let HTMLresultante = ""

    for(let i = 0; i < lista.length; i++){
        HTMLresultante = HTMLresultante + `<span>${lista[i]} </span>`

    }
    mayor.innerHTML = HTMLresultante
}









function agregarElementos(){
 const numero = parseInt(numeroInput.value)
 if(isNaN(numero)){
     return   
} 
lista.push(numero)
actualizarListado()
numeroInput.value = ""
//Math.max(...lista)  

p.textContent = `el numero mayor es: ${Math.max(...lista)}`  
} 


submitBtn.addEventListener("click", agregarElementos)
