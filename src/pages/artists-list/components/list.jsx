import { Link } from "react-router"
import placeholder from "../../../assets/placeholder.svg"


export default function ListaArtistas({ artists }) {
    return (

        <div className="rounded-xl overflow-hidden mt-12 border border-slate-300">
            <table className="w-full max-w-250 text-center">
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
                        <tr key={artist.id} className="bg-gray-50 border-b border-slate-300 last:border-b-0">
                            <td className="p-6"><img className="w-16 rounded-xl" src={artist.image ? artist.image : placeholder} alt="" /></td>
                            <td><Link to={`/artists/${artist.id}`} className="link-style">{artist.name}</Link></td>
                            <td>{artist.genre}</td>
                            <td>{artist.website ? <a href={artist.website} target="_blank" className="link-style">Sitio Web</a> : ""}</td>
                            <td>{artist.facebook ? <a href={artist.facebook} target="_blank" className="link-style">Facebook</a> : ""}</td>
                            <td>{artist.x ? <a href={artist.x} target="_blank" className="link-style">X</a> : ""}</td>
                            <td>{artist.discogs_id}</td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>


    )

}