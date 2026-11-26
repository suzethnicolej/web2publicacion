import {useState} from "React"
function Nuevo() {
    const[contador, setContador] = useStare(0);

    /* funcion suma construido con funciones flecha */

        const sumar = () =>
        {
            setContador(contador + 1);
        }

        const restar = () =>
        {
            setContador(contador - 1);
        }

    return(
        <div>
            <h1>Contador de Suzeth Nicole Jordan Flores</h1>
            <h1>{contador}</h1>
            <button onClick={sumar}>
                Click para aumentar el contador 
            </button>
            <br />

            <button onClick={restar}>
                Click para restar el contador 
            </button>

        </div>
    );
}
export default Nuevo; 