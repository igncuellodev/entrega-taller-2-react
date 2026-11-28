import placeholder from "../../../assets/placeholder.svg"

export default function ArtistTitle({ artist }) {
    return (
        <div className="flex items-center gap-8 w-full max-w-125">
            <img src={artist.image ? artist.image : placeholder} alt="" className="w-36 h-36 rounded-2xl" />
            <h1 className="font-bold text-4xl">{artist.name}</h1>
        </div>
    )
}