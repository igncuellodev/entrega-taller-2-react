import VolverButton from "../artist-detail/components/volver"

export default function NotFound({ mensaje }) {
    return (
        <section className="w-full h-screen flex flex-col items-center gap-4 justify-center">
            <h1 className="text-5xl font-bold max-w-125">Error 404 Not Found</h1>
            <p className="text-xl max-w-125 mb-8">{mensaje}</p>

            <VolverButton />
        </section>
    )
}