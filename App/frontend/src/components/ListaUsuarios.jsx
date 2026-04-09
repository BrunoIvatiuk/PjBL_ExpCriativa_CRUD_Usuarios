import "./../App.css"
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import IconeCriar from "./../assets/IconeCriar.png";
import Card from "./Card";

function ListaUsuarios() {
    const navigate = useNavigate();
    const [data,setdata] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/usuarios")
        .then(data => data.json())
        .then(response => setdata(response))
    },[])

    function deleteUser(id) {
        const confirmar = window.confirm(`Você realmente deseja deletar o usuário com ID = ${id}?`);
        if (!confirmar) return;
        fetch(`http://localhost:3001/usuarios/${id}`, {
            method: "DELETE"
        })
        .then(res => res.json())
        .then(() => {
            setdata(prevData => prevData.filter(u => u.idusuarios !== id));
        })
        .catch(err => console.error("Erro ao deletar:", err));
    }

    return (
        <div className="container">
            <h1>LISTA DE USUÁRIOS</h1>
            <div className="barra">
                <p>Feito por: Bruno Ivatiuk</p>
                <button className="btnCriar" title="Criar Usuário" onClick={() => navigate("/adicionar")}>Criar <img src={IconeCriar}/></button>
            </div>
            <div className="containerListaUsuarios">
                {data.map(usr => <Card onClickDelete={deleteUser} user={usr}></Card>)}
            </div>
        </div>
    );
}

export default ListaUsuarios;