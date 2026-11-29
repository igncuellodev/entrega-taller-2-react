import { useState } from "react"
import { API_URL } from "../../../api"
import { SLUG } from "../../../api"
import { Navigate } from "react-router"


export default function AgregarForm() {
    const [valores, setValores] = useState({})
    const [artistAgregado, setArtistAgregado] = useState(false)
    const [idArtistaNuevo, setIdArtistaNuevo] = useState()



    async function agregarArtista(e) {
        e.preventDefault()

        const response = await fetch(`${API_URL}/api/v1/${SLUG}/artists/`, {
            method: 'Post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(valores),
        })

        if (response.ok) {
            alert(`${valores.name} se ha agregado con éxito a la lista de artistas`)
            fetch(`${API_URL}/api/v1/${SLUG}/artists/`)
                .then(respuesta => respuesta.json())
                .then(artistas => {
                    const encontrarArtista = artistas.find(artista => artista.name === valores.name)
                    setIdArtistaNuevo(encontrarArtista.id)
                    setArtistAgregado(true)

                })
        }

    }



    if (artistAgregado) return <Navigate to={`/artists/${idArtistaNuevo}`} />







    return (
        <div className="w-full">
            <form action="" className="flex flex-col gap-5" onSubmit={agregarArtista}>
                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Nombre</label>
                    <input className="form-input" onChange={e => setValores({ ...valores, name: e.target.value })} id="name" type="text" placeholder="Introduce el nombre del artista" />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Género</label>
                    <input className="form-input" id="genre" onChange={e => setValores({ ...valores, genre: e.target.value })} type="text" placeholder="Introduce el género del artista" />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Sitio web</label>
                    <input className="form-input" id="website" type="url" onChange={e => setValores({ ...valores, website: e.target.value })} placeholder="Introduce el link de la web del artista" />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Facebook</label>
                    <input className="form-input" id="facebook" type="url" onChange={e => setValores({ ...valores, facebook: e.target.value })} placeholder="Introduce el facebook del artista" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">X</label>
                    <input className="form-input" id="X" type="url" onChange={e => setValores({ ...valores, x: e.target.value })} placeholder="Introduce el x del artista" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Id de Discogs</label>
                    <input className="form-input" id="dicogs_id" type="number" onChange={e => setValores({ ...valores, discogs_id: e.target.value })} placeholder="Introduce el discogs_id del artista" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Imagen(URL)</label>
                    <input className="form-input" id="image" type="url" onChange={e => setValores({ ...valores, image: e.target.value })} placeholder="Introduce la imagen del artista" />
                </div>


                <button className="bg-blue-500 py-3.5 text-white mt-6 rounded-lg hover:cursor-pointer transition ease-in duration-300 hover:-translate-y-2 hover:bg-blue-700">Agregar artista</button>

            </form>
        </div>
    )
}