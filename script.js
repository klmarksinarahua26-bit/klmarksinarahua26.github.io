function comprar(producto, precio) {
  const telefono = "51993900220"; // CAMBIA POR TU NÚMERO
  const mensaje = `Hola, quiero comprar el ${producto}. Precio: S/ ${precio}`;
  const link = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(link, "_blank");
}
