import cafe from "./assets/cafe.jpg";

function TarjetaCafe({ cantidad }) {
  const nombreCafe = "Capuchino";
  const precio = 2500;
  const total = precio * cantidad;

  return (
    <div className="tarjeta-cafe">
      <img src={cafe} alt="Café" />
      <h2>{nombreCafe}</h2>
      <p>Precio: ${precio}</p>
      <p>Cantidad: {cantidad}</p>
      <p>Total a pagar: ${total}</p>
    </div>
  );
}

export default TarjetaCafe;