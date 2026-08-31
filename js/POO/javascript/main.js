alert("funciones")
class Persona{
    //propiedades de mi clase
    id;
    nombre;
    email;
    carrito;
    constructor(id,nombre, email, carrito){
        this.id= id;
        this.nombre= nombre;
        this.email=email;
        this.carrito=[] ;
    }//constructor Persona
    mostrarDatos(){
        console.log(`id persona:${this.id},
        nombre completo: ${this.nombre},
        correo de contacto: ${this.email}`)
        }//mostrar datos
    agregarProducto(producto){
        this.carrito.push(producto);
    }
    agregarProductos(...productos){
        this.carrito.push(...productos);
    }

}//class Persona
const Jaimito=new Persona(123,"Jaimito carterazo","amolascartas@gmail.com");
Jaimito.mostrarDatos();
Jaimito.agregarProductos(["Huitlacoche","Bicicleta","Tamales", "Rines de tractor"]);
console.log(Jaimito)
