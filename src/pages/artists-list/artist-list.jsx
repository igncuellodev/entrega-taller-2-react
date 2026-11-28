import { useState, useEffect } from "react"
import { Link } from "react-router"
import { API_URL } from "../../api"
import { SLUG } from "../../api"
import ListaArtistas from "./components/list"
import AgregarArtista from "../agregar-artista/agregar-artista"
import NotFound from "../404/404"

export default function ArtistList() {
    const [artists, setArtists] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    useEffect(() => {
        async function cargar() {
            try {
                const response = await fetch(`${API_URL}/api/v1/${SLUG}/artists/`)
                if (!response.ok) throw new Error('Respuesta con error')
                setArtists(await response.json())
            } catch {
                setError('No pudimos cargar los artistas')
            } finally {
                setLoading(false)
            }
        }
        cargar()
    }, [])



    if (loading) return (
        <section className="w-full h-screen flex flex-col items-center gap-4 justify-center">
            <p className="text-4xl font-bold">Cargando artistas...</p>
            <p className="text-2xl text-gray-400">Por favor espere</p>
        </section>
    )
    if (error) return <NotFound mensaje={error} />
    return (
        <section className="full-section pt-28 mb-10">
            <div className="flex flex-col items-center justify-center">
                <h1 className="text-4xl font-bold mb-6">Artistas</h1>
                <div className="flex gap-2 mb-10">
                    <p>{artists.length} artistas</p> <span>◦</span> <Link to="/agregar-artista" className="text-blue-500 font-bold underline">Agregar artista</Link>
                </div>
            </div>
            <ListaArtistas artists={artists} />

        </section>


    )
}