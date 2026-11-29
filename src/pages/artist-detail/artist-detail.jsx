import { useParams, Navigate } from "react-router"
import { useEffect, useState } from "react"
import { API_URL } from "../../api"
import { SLUG } from "../../api"
import NotFound from "../404/404"
import ArtistTitle from "./components/artist-title"
import ArtistForm from "./components/artist-form"
import VolverButton from "./components/volver"
import DeleteIcon from "../../assets/delete.svg"
import ArtistList from '../artists-list/artist-list'

export default function ArtistDetail() {
    const { id } = useParams()
    const [artist, setArtist] = useState()
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [albums, setAlbums] = useState([])
    const [totalAlbums, setTotalAlbums] = useState(0)
    const [artistaEliminado, setArtistaEliminado] = useState(false)



    useEffect(() => {
        async function cargar() {
            try {
                const response = await fetch(`${API_URL}/api/v1/${SLUG}/artists/${id}`)
                if (!response.ok) throw new Error('Respuesta con error')
                setArtist(await response.json())



            } catch {
                setError('No pudimos encontrar al artista que estás buscando')
            } finally {
                setLoading(false)
            }
        }


        cargar()


    }, [id])




    async function cargar() {
        try {
            const response = await fetch(`${API_URL}/api/v1/${SLUG}/artists/${id}`)
            if (!response.ok) throw new Error('Respuesta con error')
            setArtist(await response.json())



        } catch {
            setError('No pudimos encontrar al artista que estás buscando')
        } finally {
            setLoading(false)
        }


    }




    useEffect(() => {
        if (loading === false) {
            if (artist.discogs_id) {
                fetch(`${API_URL}/api/v1/${SLUG}/artists/${id}/albums`)
                    .then(response => response.json())
                    .then(data => {
                        setTotalAlbums(data.total)
                        setAlbums(data.albums)
                    })

            }
        }


    }, [artist])



    function ActivarEliminacion() {

        const confirmar = confirm(`¿Quieres eliminar a ${artist.name}?`)
        if (confirmar === true) {

            async function eliminarArtista() {
                const response = await fetch(`${API_URL}/api/v1/${SLUG}/artists/${id}/`, {
                    method: 'Delete',
                })

                if (response.ok) {
                    setArtistaEliminado(true)
                }

            }


            eliminarArtista()


        }



        console.log(confirmar)

    }





    if (loading) return (
        <section className="w-full h-screen flex flex-col items-center gap-4 justify-center">
            <p className="text-4xl font-bold">Cargando artista...</p>
            <p className="text-2xl text-gray-400">Por favor espere</p>
        </section>
    )

    if (error) return <NotFound mensaje={error} />


    if (artistaEliminado) return <Navigate to="/artists/" />
    return (

        <section className="flex flex-col justify-center items-center py-28  gap-12">
            <VolverButton />
            <ArtistTitle artist={artist} />
            <ArtistForm artist={artist} cargar={cargar} />


            <button className="text-red-500 font-bold text-xl flex gap-2 transition ease-in hover:scale-105 hover:cursor-pointer hover:opacity-50" onClick={() => ActivarEliminacion()}>Eliminar Artista <img className="w-5" src={DeleteIcon} alt="" /></button>

            <div className="w-full max-w-160">
                <hr className="border-none h-px bg-gray-300" />
                <h2 className="mt-6 font-bold text-2xl">Álbumes</h2>


                {artist.discogs_id ?

                    <section className="mt-4 w-full">
                        <p className="text-xl"><span className="font-bold">{totalAlbums}</span> álbumes según Discogs (Se muestran los primeros 50)</p>

                        <div className="rounded-xl overflow-hidden mt-12 border border-slate-300">
                            <table className="w-full">

                                <thead>
                                    <tr className="bg-blue-500">
                                        <th className="text-left p-4 text-white">Título del álbum</th>
                                        <th className="text-center p-4 text-white">Año</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {albums.map((album, index) => (
                                        <tr key={index} className="bg-gray-50 border-b border-slate-300 last:border-b-0">
                                            <td className="p-5">{album.title}</td>
                                            <td className="text-center">{album.year}</td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                        </div>



                    </section> : <p className="mt-4">Agrega discogs_id para ver los álbumes</p>}

            </div>
        </section >



    )

}

