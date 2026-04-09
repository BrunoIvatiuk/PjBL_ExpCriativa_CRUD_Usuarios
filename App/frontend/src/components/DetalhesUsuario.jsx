import "./../styles/DetalhesUsuarioStyle.css"
import {useParams, useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";

function DetalhesUsuario() {
    const {id} = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState({
            nome:"",
            idade:0,
            email:"",
            telefone:"",
            cpf:""
        });
    
    useEffect(() => {
        fetch(`http://localhost:3001/usuarios/${id}`)
            .then(res => res.json())
            .then(data => setUser(data));
    }, [id]);

    return (
        <>
           <div className="containerDetalhes">
                <button className="btnX" onClick={() => navigate("/")}>X</button>
                <div className="informacoesDetalhes">
                    <h2>Informações:</h2>
                    <div>
                        <p><strong>ID:</strong> {user.idusuarios}<br></br></p>
                        <p><strong>Nome:</strong> {user.nome}<br></br></p>
                        <p><strong>Idade:</strong> {user.idade}<br></br></p>
                        <p><strong>Email:</strong> {user.email} <br></br></p>
                        <p><strong>Telefone:</strong> {user.telefone} <br></br></p>
                        <p><strong>CPF:</strong> {user.cpf}</p>
                    </div>
                </div>
           </div>
        </>
    )
}

export default DetalhesUsuario;