import {useParams, useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import "./../styles/EditarUsuarioStyle.css"

function EditarUsuario() {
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

    function atualizarValor(e) {
        setUser({ ...user, [e.target.name]: e.target.value});
    }

    function enviar(e) {
        e.preventDefault();

        if (user.nome.length > 50) {
            alert("O nome deve ter no máximo 50 caracteres.");
            return;
        }

        if (user.nome == "") {
            alert("Preencha o campo: Nome");
            return;
        }

        if (isNaN(user.idade)) {
            alert("O campo idade deve ser preenchido apenas com dígitos numéricos maiores que zero");
            return;
        }

        if (user.email.length > 50) {
            alert("O email deve ter no máximo 50 caracteres.");
            return;
        }

        if (user.email == "") {
            alert("Preencha o campo: Email");
            return;
        }

        if (user.telefone.length !== 8 || isNaN(user.telefone)) {
            alert("O campo telefone deve conter apenas 8 dígitos numéricos");
            return;
        }

        if (user.cpf.length !== 11 || isNaN(user.cpf)) {
            alert("O campo cpf deve conter apenas 11 dígitos numéricos");
            return;
        }

        fetch(`http://localhost:3001/usuarios/${id}`, {
            method: "PUT",
            headers: {"Content-type": "application/json"},
            body: JSON.stringify(user)
        })
        .then(res => res.json())
        .then(() => {
            alert("Usuário atualizado com sucesso!");
            navigate("/");
        });
    }

    return (
        <div className="telaEditar">
            <button className="btnX" onClick={() => navigate("/")}>X</button>
            <form onSubmit={enviar} className="formEditar">
                <h2>Editar Usuário {id}</h2>
                <label>Nome:</label>
                <input name="nome" value={user.nome} onChange={atualizarValor}/>

                <label>Idade:</label>
                <input name="idade" value={user.idade} onChange={(atualizarValor)}/>

                <label>Email:</label>
                <input name="email" value={user.email} onChange={atualizarValor}/>

                <label>Telefone:</label>
                <input name="telefone" value={user.telefone} onChange={atualizarValor}/>
                
                <label>CPF:</label>
                <input name="cpf" value={user.cpf} onChange={atualizarValor}/>    
                
                <button type="submit">Salvar</button>
            </form>
        </div>
    )
}

export default EditarUsuario;