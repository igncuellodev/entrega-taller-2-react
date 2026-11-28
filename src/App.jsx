import { Navigate, Route, Routes } from 'react-router'
import ArtistList from './pages/artists-list/artist-list'
import ArtistDetail from './pages/artist-detail/artist-detail'
import NotFound from './pages/404/404'
import AgregarArtista from './pages/agregar-artista/agregar-artista'

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/artists" />} />
            <Route path="/artists" element={<ArtistList />} />
            <Route path="/artists/:id" element={<ArtistDetail />} />
            <Route path="/agregar-artista" element={<AgregarArtista />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )


}