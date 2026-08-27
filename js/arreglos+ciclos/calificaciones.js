const calis=[4.3,5.0,4.1,4.4,3.1,4.0];
//Primero hay que sumar todas los elementos dentro del arreglo
let suma=0
calis.forEach((cali)=>{suma+=cali;});
//El signo igual guarda lo que estamos sumando
//Ahora dividimos el total de la suma entre la cantidad de elementos del arreglo
const promedio=suma/calis.length;
console.log(promedio.toFixed(1));
