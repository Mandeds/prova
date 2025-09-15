import Final from "../pages/final/final";
import Inicio from "../pages/inicio/inicio";
import { BrowserRouter, Routes, Route } from './routes.jsx'

function Navegacao() {
    return (
        <BrowserRouter>

            <Routes>
                <Route path='/' element={<Final />} />
                <Route path="/Inicio" element={<Inicio />} />
            </Routes>

        </BrowserRouter>
    )
}

export default Navegacao;