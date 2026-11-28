import { Link } from "react-router"


export default function ListaArtistas({ artists }) {
    return (
        <table className="w-full max-w-250 text-center border border-gray-300">
            <thead className="bg-primary">
                <tr>
                    <th></th>
                    <th className="p-2 text-white">Nombre</th>
                    <th className="p-2 text-white">Género</th>
                    <th className="p-2 text-white">Sitio web</th>
                    <th className="p-2 text-white">Facebook</th>
                    <th className="p-2 text-white">X</th>
                    <th className="p-2 text-white">Discogs</th>
                </tr>
            </thead>


            <tbody>
                {artists.map(artist => (
                    <tr key={artist.id}>
                        <td className="p-6"><img className="w-16 rounded-xl" src={artist.image ? artist.image : "https://placehold.net/400x400.png"} alt="" /></td>
                        <td><Link to={`/artists/${artist.id}`} className="link-style">{artist.name}</Link></td>
                        <td>{artist.genre}</td>
                        <td><a href={artist.website} target="_blank" className="link-style">Sitio Web</a></td>
                        <td><a href={artist.facebook} target="_blank" className="link-style">Facebook</a></td>
                        <td><a href={artist.x} target="_blank" className="link-style">X</a></td>
                        <td>{artist.discogs_id}</td>
                    </tr>
                ))}
            </tbody>

        </table>

    )

}