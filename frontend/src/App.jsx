import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../src/paginas/Login";
import Home from "../src/paginas/Home.jsx";
import Vehiculos from "../src/paginas/Vehiculos.jsx";
import Ciudades from "../src/paginas/Ciudades.jsx";
import Viajes from "../src/paginas/Viajes.jsx";
import Register from "../src/paginas/Register.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/vehiculos" element={<Vehiculos />} />
        <Route path="/ciudades" element={<Ciudades />} />
        <Route path="/viajes" element={<Viajes />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
