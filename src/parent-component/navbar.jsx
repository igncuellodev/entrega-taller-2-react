import { Outlet, Link } from "react-router"
import UserIcon from "../assets/UserCircle.svg"
import GuitarIcon from "../assets/Guitar.svg"


export default function Navbar() {
    return (

        <section>
            <header className="w-full flex justify-center p-8">
                <nav className="w-full max-w-250 flex justify-between">
                    <Link to="/artists" className="link-style flex items-center gap-2"><img className="w-8" src={GuitarIcon} alt="" />Artistas</Link>
                    <button className="flex items-center gap-3">Iniciar sesión <img src={UserIcon} alt="" /></button>

                </nav>

            </header>
            <Outlet />

        </section>
    )
}