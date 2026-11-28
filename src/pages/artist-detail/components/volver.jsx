import { Link } from "react-router"


export default function VolverButton() {
    return (
        <div className="flex max-w-125 w-full">
            <Link to="/artists" className="link-style">← Volver a la lista</Link>
        </div>
    )
}