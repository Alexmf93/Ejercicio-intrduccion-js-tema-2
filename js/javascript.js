// Ejercicio 1

console.log("Bienvenido a la tienda de jamones")

let precio = 100

let iva = 21

let resultado = (precio*iva)/100 + precio

console.log("El precio total del jamon es "+resultado)

// Ejercicio 2

console.log ("LLega la navidad")

let jamonesSobrantes = 23
let empleadosAfortunados = 10

let jamonesEmpleado = parseInt(jamonesSobrantes/empleadosAfortunados)
// parseInt para que no salgan decimales
let jamonesSobran = jamonesSobrantes % empleadosAfortunados

console.log("A los empleados le han tocado " +jamonesEmpleado+ " y han sobrado "+jamonesSobran)

// Ejercicio 3

console.log("Empleado")

let nombre = "Javier"
let profesion = "Vividor"
let antiguedad = 6
let sueldo = 10
let plus = 10
let sueldoConPlus = sueldo + (plus/100 * antiguedad)
let mensaje = ("Nombre: "+nombre+", Profesion: "+profesion+", Antiguedad "+antiguedad+", Sueldo: "+sueldo+", Plus antiguedad "+antiguedad)
let mensaje2 = ("El plus de sueldo es "+sueldoConPlus)

console.log(mensaje)
document.getElementById("informacion").innerText = mensaje
document.getElementById("informacion2").innerText = mensaje2

//Ejercicio 4

let listaEmpleados = ["Javier", "Alejandro", "David", "Chema", "Ivan", "Antonia", "Manuel"]

//alert
//alert ("Hola")

//prompt devuelve el texto introducido por el usuario
// let empleadoPrompt = prompt("Introduce el nombre del empleado")
// document.getElementById("empleadoTxt").innerText = empleadoPrompt

//soluciom 1
// let saludoEmpleado = "Acceso denegado"
// for ( let i = 0 ; i<listaEmpleados.length; i++){
//     if (empleadoPrompt == listaEmpleados[i]){
//         saludoEmpleado = "Hola "+empleadoPrompt

//     }
// }
// document.getElementById("empleadoTxt").innerText = saludoEmpleado

//solucio 2 

// listaEmpleados.forEach(empleado => {
//     if(empleadoPrompt == empleado){
//         saludoEmpleado =`Hola ${empleado}`
//     }
    
// });
//solucion 3 usando include

// if(listaEmpleados.includes(empleadoPrompt)){
//     saludoEmpleado = `Hola ${empleadoPrompt}`
// }
// document.getElementById("empleadoTxt").innerText = saludoEmpleado

//Ejercicio 5

let listaProductosHtml = document.getElementById("listaProductos")

let productoComprar = null

do{
    productoComprar = prompt("Que producto quiere comprar?")
    //Añadir el productoComprar a la listaProductosHtml
    if( productoComprar !== null){
        listaProductosHtml.innerHTML += `<li>${productoComprar}</li>`
    }
    
}while(productoComprar!==null)



