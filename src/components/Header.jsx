import style from "../components/Header.module.css"
import { Link } from "react-router-dom"

function Header() {
    return <div className="d-flex justify-content-between align-items-center p-4">
        <div className={style.container_logo}>
            <Link to="/"><img src="/logo.png" alt="logo MatronaeDB" className={style.logo} /></Link>
        </div>

        <div className="d-flex gap-3">
            <Link to="/">Homepage</Link>
            <Link to="/inscriptions">Portale iscrizioni</Link>
        </div>
    </div>
}

export default Header