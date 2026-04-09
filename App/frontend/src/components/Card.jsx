import {useNavigate} from "react-router-dom";
import "./../styles/CardStyle.css"
import IconeInfo from "./../assets/IconeInfo.png"
import IconeExcluir from "./../assets/IconeExcluir.png"
import IconeEditar from "./../assets/IconeEditar.png"

function Card(props){
    const navigate = useNavigate();
    return(
        <>
            <div className="containerCard">
                <div className="informacoesCard">
                    <strong>ID:</strong> {props.user.idusuarios} <br />
                    <strong>Nome:</strong> {props.user.nome}
                </div>
                 
                <div className="btnsCard">
                    <button className="btnCard" title="Ver Detalhes" onClick={() => navigate(`/detalhes/${props.user.idusuarios}`)}> 
                        <img src={IconeInfo} className="IconeBtn"/>
                    </button>

                    <button className="btnCard" title="Editar" onClick={() => navigate(`/editar/${props.user.idusuarios}`)}> 
                        <img src={IconeEditar} className="IconeBtn"/>
                    </button>

                    <button className="btnCard btnExcluir" title="Excluir" onClick={(e) => {props.onClickDelete(props.user.idusuarios)}}> 
                        <img src={IconeExcluir} className="IconeBtn"/>
                    </button>
                </div>
            </div>
        </>
    )
}

export default Card;