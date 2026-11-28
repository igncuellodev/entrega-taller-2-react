export default function AgregarForm() {
    return (
        <div className="w-full">
            <form action="" className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Nombre</label>
                    <input className="form-input" id="name" type="text" placeholder="Introduce el nombre del artista" />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Género</label>
                    <input className="form-input" id="name" type="text" placeholder="Introduce el nombre del artista" />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Sitio web</label>
                    <input className="form-input" id="name" type="text" placeholder="Introduce el nombre del artista" />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Facebook</label>
                    <input className="form-input" id="name" type="text" placeholder="Introduce el nombre del artista" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">X</label>
                    <input className="form-input" id="name" type="text" placeholder="Introduce el nombre del artista" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Id de Discogs</label>
                    <input className="form-input" id="name" type="text" placeholder="Introduce el nombre del artista" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold">Imagen(URL)</label>
                    <input className="form-input" id="name" type="text" placeholder="Introduce el nombre del artista" />
                </div>


                <button className="bg-blue-500 py-3.5 text-white mt-6 rounded-lg hover:cursor-pointer transition ease-in duration-300 hover:-translate-y-2 hover:bg-blue-700">Agregar artista</button>

            </form>
        </div>
    )
}