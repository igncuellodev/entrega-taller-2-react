import { useState } from "react"
import { useParams } from "react-router"
import { API_URL } from "../../../api"
import { SLUG } from "../../../api"

export default function ArtistForm({ artist, cargar }) {
    const [mensaje, setMensaje] = useState("")
    const [valores, setValores] = useState(artist)
    const { id } = useParams()


    async function guardar(e) {
        e.preventDefault()
        if (valores.name.trim() === '') {
            setMensaje('El nombre es obligatorio')
            return
        }
        const response = await fetch(`${API_URL}/api/v1/${SLUG}/artists/${id}/`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(valores),
        })
        setMensaje(response.ok ? '✅ Se ha guardado correctamente' : 'No pudimos guardar')
        if (response.ok) {
            cargar()
        }
    }






    return (
        <div className="w-full max-w-125 shadow-xl p-10 rounded-3xl">


            <form onSubmit={guardar} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                    <label htmlFor="nombre" className="font-semibold">Nombre</label>
                    <input type="text" id="name" onChange={e => setValores({ ...valores, name: e.target.value })} defaultValue={artist.name} className="form-input" />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="" className="font-semibold">Género</label>
                    <input type="text" id="genre" onChange={e => setValores({ ...valores, genre: e.target.value })} defaultValue={artist.genre} className="form-input" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="" className="font-semibold">Sitio web</label>
                    <input type="url" id="website" onChange={e => setValores({ ...valores, website: e.target.value })} defaultValue={artist.website} className="form-input" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="" className="font-semibold">Facebook</label>
                    <input type="url" id="facebook" onChange={e => setValores({ ...valores, facebook: e.target.value })} defaultValue={artist.facebook} className="form-input" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="" className="font-semibold">X</label>
                    <input type="url" onChange={e => setValores({ ...valores, x: e.target.value })} id="x" defaultValue={artist.x} className="form-input" />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="" className="font-semibold">Id de Discogs</label>
                    <input type="number" onChange={e => setValores({ ...valores, discogs_id: e.target.value })} id="discogs_id" defaultValue={artist.discogs_id} className="form-input" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="" className="font-semibold">Imagen (URL)</label>
                    <input type="text" onChange={e => setValores({ ...valores, image: e.target.value })} id="image" defaultValue={artist.image} className="form-input" />
                </div>


                <button className="bg-blue-500 py-3.5 text-white mt-6 rounded-lg hover:cursor-pointer transition ease-in duration-300 hover:-translate-y-2 hover:bg-blue-700">Guardar Cambios</button>

            </form>


            {mensaje && <p className="mt-8">{mensaje}</p>}

        </div>



    )


}