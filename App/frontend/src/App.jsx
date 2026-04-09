import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import "./App.css"
import EditarUsuario from "./components/EditarUsuario"
import ListaUsuarios from "./components/ListaUsuarios"
import AdicionarUsuario from "./components/AdicionarUsuario"
import DetalhesUsuario from "./components/DetalhesUsuario"

function App(){
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ListaUsuarios />}/>
        <Route path="/detalhes/:id" element={<DetalhesUsuario />}></Route>
        <Route path="/editar/:id" element={<EditarUsuario />}/>
        <Route path="/adicionar" element={<AdicionarUsuario />}></Route>
      </Routes>
    </Router>
  );
}

export default App;