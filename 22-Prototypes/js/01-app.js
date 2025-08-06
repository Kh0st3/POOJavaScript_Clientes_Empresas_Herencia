const cliente = {
    nombre: 'Ricardo',
    saldo: 500
};

console.log(cliente);
console.log(typeof cliente);


// Segunda forma de realizar el primer objeto el cual es reutilizable mientras el primero no
function Cliente(nombre, saldo) {
    this.nombre = nombre;
    this.saldo = saldo;
}

const ricardo = new Cliente('Ricardo', 500);

console.log(ricardo);