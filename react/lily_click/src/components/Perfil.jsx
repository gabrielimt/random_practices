import { useState } from "react";

export default function Perfil(){
    const [contador, setContador] = useState(0);

    return (
        <section id="painel">
            <section>
                <p>Fome = {contador}</p>
            </section>
            <button onClick={() => setContador(contador + 1)}>
                Alimentar
            </button>
            <button onClick={() => setContador(contador - 1)}>
                Brincar
            </button>
        </section>
    )
}