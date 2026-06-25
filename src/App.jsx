import { useState } from "react";
import "./App.css";
import Encabezado from "./Encabezado";
import TarjetaCafe from "./TarjetaCafe";

function App() {
  const [cantidad, setCantidad] = useState(1);

  return (
    <div className="app">
      <Encabezado />

      <div className="input-box">
        <label>Cantidad de cafés:</label>
        <input
          type="number"
          value={cantidad}
          onChange={(e) => setCantidad(Number(e.target.value))}
          min="1"
        />
      </div>

      <TarjetaCafe cantidad={cantidad} />
    </div>
  );
}

export default App;