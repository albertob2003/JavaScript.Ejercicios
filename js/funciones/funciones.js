alert("Buenos días")
let radioUsuaerio=prompt("introduce el radio");
let radioInput=parseFloat(radioUsuaerio)
function calcularVolumen(radio){
    return(4/3)*Math.PI*Math.pow(radio, 3);
}
let resultado=calcularVolumen(radioUsuaerio)
console.log("El volumen de la esfera se calcula con la fórmula 4/3*pi*radio al cuadrado.Si lo aplicamos a tu radio proporcionado nos da "+resultado)

function velocidadEsfera(){
    let distanciaInput=prompt("Ingresa la distancia en metros")
    let tiempoInput=prompt("Ingresa el tiempo transcurrido en segundos");
    let distancia=parseFloat(distanciaInput);
    let tiempo=parseFloat(tiempoInput);
    let velocidad=distancia/tiempo
    console.log("Tu esfera, al dividir su distancia recorrida por el tiempo, podemos ver que va a una velocidad de " + velocidad+" m/s")
}
velocidadEsfera();

const calcVolumen=raradio=>(4/3)*Math.PI*Math.pow(raradio,3)
const raradioUsuario=prompt("Introduce el radio de esta otra esfera:");
const raradioInput=parseFloat(raradioUsuario);
const solucion=calcVolumen(raradioInput)
console.log("El volumen de la esfera se calcula con la fórmula 4/3*pi*radio al cuadrado.Si lo aplicamos a tu radio proporcionado nos da "+solucion)

const calcularVelocidad=()=>console.log("La velocidad de la segunda esfera es:"+(prompt("Ingresa la distancia")/prompt("Ingresa el tiempo")));
calcularVelocidad();
