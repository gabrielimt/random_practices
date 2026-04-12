import lily from "../assets/lily_neutral.png"
import "./Lily.css";

export default function Lily() {
    return (
        <header id="lily">
            <h1>Lily</h1>
            <img src={lily} alt="Lilyzinha" />
        </header>
    );
}