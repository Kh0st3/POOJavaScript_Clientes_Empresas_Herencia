function Cliente(nombre, saldo) {
    this.nombre = nombre;
    this.saldo = saldo;
};

const ricardo = new Cliente('Ricardo', 500);

function formatearCliente(cliente) {
    const { nombre, saldo } = cliente;
    return `El cliente ${nombre} tiene un saldo de ${saldo}`;
};

console.log( formatearCliente(ricardo));

function formatearEmpresa(empresa) {
    const { nombre, saldo } = empresa;
    return `El cliente ${nombre} tiene un saldo de ${saldo} y pertenece a la categoria ${categoria}`;
};

function Empresa(nombre, saldo, categoria) {
    this.nombre = nombre;
    this.saldo = saldo;
    this.categoria = categoria;
};

const NukleCreative = new Empresa('Nukle Creative', 10000, 'Diseño');

console.log(formatearEmpresa(NukleCreative));