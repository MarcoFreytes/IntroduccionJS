precio = 400000

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio

cantidadSpan = document.querySelector(".cantidad");
function incrementar() {
 cantidadSpan = document.querySelector(".cantidad");
 let cantidad = Number(cantidadSpan.innerHTML);
    cantidad = cantidad + 1;
    cantidadSpan.innerHTML = cantidad;
    valorTotalSpan = document.querySelector(".valor-total");
    valorTotalSpan.innerHTML = precio * cantidad;
}
function decrementar() {
    cantidadSpan = document.querySelector(".cantidad");
    let cantidad = Number(cantidadSpan.innerHTML);
    cantidad = cantidad - 1;
    if (cantidad < 0) {
        cantidad = 0;
    }
    cantidadSpan.innerHTML = cantidad;
    valorTotalSpan = document.querySelector(".valor-total");
    valorTotalSpan.innerHTML = precio * cantidad;
}

