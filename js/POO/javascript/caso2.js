class Persona {
    id;
    nombre;
    email;
    carrito;

    constructor(id, nombre, email) {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.carrito = []; 
    }

    mostrarDatos() {
        console.log(`id persona:${this.id}, nombre: ${this.nombre}`);
    }

    agregarProductos(...productos) {
        this.carrito.push(...productos);
    }

    // Calcula la suma bruta de los artículos en el carrito
    obtenerSubtotalCarrito() {
        return this.carrito.reduce((acumulado, producto) => acumulado + producto.precio, 0);
    }

    // Regla de envío base
    calcularEnvio(totalOrden) {
        return 100;
    }

    // Método final para calcular el cobro total
    calcularTotalOrden() {
        const subtotal = this.obtenerSubtotalCarrito();
        const envio = this.calcularEnvio(subtotal);
        return subtotal + envio;
    }
}

// --- SUBCLASE USUARIO ---
class Usuario extends Persona {
    constructor(id, nombre, email) {
        super(id, nombre, email);
    }

    // Sobrescribe regla de envío (> 299.99)
    calcularEnvio(totalOrden) {
        return totalOrden > 299.99 ? 0 : 100;
    }
}

// --- SUBCLASE USUARIO PRO ---
class UsuarioPro extends Persona {
    constructor(id, nombre, email) {
        super(id, nombre, email);
    }

    // Sobrescribe regla de envío (> 199.99)
    calcularEnvio(totalOrden) {
        return totalOrden > 199.99 ? 0 : 100;
    }

    // Sobrescribe el cálculo del total para aplicar el 5% de descuento antes del envío
    calcularTotalOrden() {
        const subtotal = this.obtenerSubtotalCarrito();
        const subtotalConDescuento = subtotal * 0.95; // Aplica 5% de descuento
        const envio = this.calcularEnvio(subtotalConDescuento);
        return subtotalConDescuento + envio;
    }
}

// --- PRUEBAS DEL SISTEMA ---

// Productos de prueba
const articulo1 = { nombre: "Tamales Gourmet", precio: 50 };
const articulo2 = { nombre: "Rines de tractor", precio: 200 };

// 1. Persona Normal (Subtotal: 250 + Envió fijo: 100 = 350)
const jaimito = new Persona(123, "Jaimito", "jaimito@gmail.com");
jaimito.agregarProductos(articulo1, articulo2);
console.log(`Total Persona Normal: $${jaimito.calcularTotalOrden()}`); 

// 2. Usuario Normal (Subtotal: 250. No supera los 299.99, paga envío: 250 + 100 = 350)
const usuarioNormal = new Usuario(456, "Ana", "ana@gmail.com");
usuarioNormal.agregarProductos(articulo1, articulo2);
console.log(`Total Usuario Normal: $${usuarioNormal.calcularTotalOrden()}`);

// 3. Usuario Pro (Subtotal: 250. Descuento 5% = 237.5. Como 237.5 > 199.99, envío gratis: 237.5 + 0 = 237.5)
const usuarioPremium = new UsuarioPro(789, "Carlos", "carlos@gmail.com");
usuarioPremium.agregarProductos(articulo1, articulo2);
console.log(`Total Usuario Pro: $${usuarioPremium.calcularTotalOrden()}`);
