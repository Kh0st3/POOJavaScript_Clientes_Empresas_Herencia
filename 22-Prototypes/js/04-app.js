function Cliente(nombre, saldo) {
    this.nombre = nombre;
    this.saldo = saldo;
};

Cliente.prototype.tipoCliente = function() {
    let tipo;

    if(this.saldo > 10000) {
        tipo = 'Gold';
    } else if(this.saldo > 5000){
        tipo = 'Platinum';
    } else {
        tipo = 'Normal';
    };
    return tipo;
};

Cliente.prototype.nombreClienteSaldo = function() {
    return `El cliente ${this.nombre}; Saldo: ${this.saldo}, Tipo Cliente: ${this.tipoCliente()}`;
};

Cliente.prototype.retiraSaldo = function(retira) {
    this.saldo -= retira;
};

function Persona(nombre, saldo, telefono) {
    Cliente.call(this, nombre, saldo);
    this.telefono = telefono;
};

Persona.prototype = Object.create( Cliente.prototype );
Persona.prototype.constructor = Cliente;

// Instanciarlo
const ricardo = new Persona('Ricardo', 10000, 3203219876);
console.log(ricardo);
console.log(ricardo.nombreClienteSaldo());

Persona.prototype.mostrarTelefono = function() {
    return `El telefono de esta persona es ${this.telefono}`;
};

console.log(ricardo.mostrarTelefono());