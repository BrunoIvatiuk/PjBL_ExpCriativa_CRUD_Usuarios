import "./../styles/AdicionarUsuarioStyle.css"
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";

function AdicionarUsuario() {
    const navigate = useNavigate();
    const [user, setUser] = useState({
        nome:"",
        idade:0,
        email:"",
        telefone:"",
        cpf:""
    });

    function atualizarValor(e) {
        setUser({ ...user, [e.target.name]: e.target.value});
    }

    function adicionar(e) {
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

        fetch("http://localhost:3001/usuarios", {
            method:"POST",
            headers: {"Content-type": "application/json"},
            body: JSON.stringify(user)
        })
        .then(res => res.json())
        .then(() => {
            alert("Usuário criado com sucesso!");
            navigate("/");
        })
        .catch(err => {
            console.error(err);
            alert("Não foi possível criar o usuário");
        })
    }

    return (
        <div className="telaCriar">
            <button className="btnX" onClick={() => navigate("/")}>X</button>
            <form onSubmit={adicionar} className="formCriar">
                <h2>Criar Usuário</h2>
                <label>Nome:</label>
                <input name="nome" placeholder="Nome" onChange={atualizarValor}/>
                
                <label>Idade:</label>
                <input name="idade" placeholder="Idade" onChange={atualizarValor}/>
                
                <label>Email:</label>
                <input name="email" placeholder="Email" onChange={atualizarValor}/>
                
                <label>Telefone:</label>
                <input name="telefone" placeholder="Telefone" onChange={atualizarValor}/>
                
                <label>CPF:</label>
                <input name="cpf" placeholder="CPF" onChange={atualizarValor}/>

                <button type="submit">Adicionar</button>
            </form>
        </div>
    );
}

export default AdicionarUsuario;