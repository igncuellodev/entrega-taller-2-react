import AgregarForm from "./components/agregar-artista-form"
import VolverButton from "../artist-detail/components/volver"

export default function AgregarArtista() {
    return (
        <section className="w-full min-h-screen flex flex-col justify-center items-center gap-10">
            <VolverButton />
            <h1 className="font-bold text-4xl w-full max-w-125">Nuevo Artista</h1>
            <div className="form-wrapper max-w-125 w-full">
                <AgregarForm />
            </div>

        </section>
    )
}