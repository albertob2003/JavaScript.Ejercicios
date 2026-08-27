let correctPassword="admin123";
let contrasenaIngresada=""
let intentos=0
do{
    contrasenaIngresada=prompt("Introduzca su contraseña: ");intentos++
    if(contrasenaIngresada===correctPassword){
        console.log("Acceso. concedido");break;
    }
} while(intentos<3);
if(contrasenaIngresada!==correctPassword&&intentos===3){
    console.log("Cuenta bloqueada");
}